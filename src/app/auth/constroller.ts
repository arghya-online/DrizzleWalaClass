import type { Request, Response } from "express";
import { signupPayloadModel } from "./models";
import { db } from "../../db";
import { usersTable } from "../../db/schema";
import { eq } from "drizzle-orm";
import Crypto, { randomBytes } from "crypto";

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

    if (firstName === null || lastName === null) {
      return res.status(400).json({
        message: "Body validation failed",
        errors: {
          firstName: "firstName must be a non-null string",
          lastName: "lastName must be a non-null string",
        },
      });
    }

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
  }
}

export default AuthenticationController;
