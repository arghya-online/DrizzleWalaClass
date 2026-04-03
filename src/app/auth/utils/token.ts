import * as JWT from "jsonwebtoken";

export interface UserTokenPayload {
  id: string;
  email: string;
}

const JWT_SECRET = "myjwtsecret";

export function createUserToken(payLoad: UserTokenPayload) {
  const token = JWT.sign(payLoad, JWT_SECRET);
  return token;
}

export function verifyUserToken(token: string) {
  try {
    const payload = JWT.verify(token, JWT_SECRET) as UserTokenPayload;
    return payload;
  } catch (error) {
    return null;
  }
}
