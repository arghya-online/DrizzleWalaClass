import type { Request, Response } from "express";
import { signinPayLoadModel, signupPayloadModel } from "./models";
import { db } from "../../db";
import { usersTable } from "../../db/schema";
import { eq } from "drizzle-orm";
import Crypto, { randomBytes } from "crypto";
import { createUserToken } from "./utils/token";
import { UserTokenPayload } from "./utils/token";

class AuthenticationController {
  public async handleSignUp(req: Request, res: Response) {
    const validationResult = await signupPayloadModel.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: "Body validation failed",
        errors: validationResult.error.issues,
      });
    }

    const { firstName, lastName, email, password } = validationResult.data;

    const userEmailResult = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (userEmailResult.length > 0) {
      return res.status(400).json({
        error: "duplicatre entry",
        message: `User with email ${email} already exists`,
      });
    }
    const salt = randomBytes(32).toString("hex");

    const hash = Crypto.createHash("sha256")
      .update(password + salt)
      .digest("hex");

    const result = await db
      .insert(usersTable)
      .values({
        firstName,
        lastName,
        email,
        password: hash,
        salt,
      })
      .returning({
        id: usersTable.id,
        email: usersTable.email,
      });

    return res.status(201).json({
      message: "Sign-up successful",
      user: {
        id: result[0].id,
        email: result[0].email,
      },
    });
  }

  public async handleSignIn(req: Request, res: Response) {
    const validationResult = await signinPayLoadModel.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        message: "Body validation failed",
        errors: validationResult.error.issues,
      });
    }

    const { email, password } = validationResult.data;

    const [userSelect] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (!userSelect) {
      return res.status(400).json({
        message: `User with email ${email} does not exist`,
      });
    }

    const salt = userSelect.salt;

    if (!salt) {
      return res.status(400).json({
        message: "User data is invalid",
      });
    }

    const hash = Crypto.createHash("sha256")
      .update(password + salt)
      .digest("hex");

    if (hash !== userSelect.password) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    // Generate a token or session here and send it back to the client
    const token = createUserToken({
      id: userSelect.id,
      email: userSelect.email,
    });
    return res.json({ message: "SignIn Success", data: { token } });
  }

  public async handleMe(req: Request, res: Response) {
    // @ts-ignore
    const { id, email } = req.user! as UserTokenPayload;

    const [userResult] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, id));

    if (!userResult) {
      return res.status(404).json({
        message: `User with email ${email} was not found`,
      });
    }

    return res.json({
      message: "User data retrieved successfully",
      user: {
        id: userResult.id,
        email: userResult.email,
        firstName: userResult.firstName,
        lastName: userResult.lastName,
      },
    });
  }
}

export default AuthenticationController;
