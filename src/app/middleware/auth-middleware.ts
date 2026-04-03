import type { Request, Response, NextFunction } from "express";
import { verifyUserToken } from "../auth/utils/token";

export function authenticationMiddleware() {
  return (req: Request, res: Response, next: NextFunction) => {
    // Here you would typically check for a token in the request headers,

    const header = req.headers["authorization"];
    if (!header) {
      return next();
    }

    if (!header?.startsWith("Bearer ")) {
      return res.status(400).json({
        message: "Invalid authorization header. Must start with 'Bearer '",
      });
    }

    const token = header.split(" ")[1];
    if (!token) {
      return res.status(400).json({
        message:
          "Invalid authorization header. Must start with 'Bearer ' and contain a token.",
      });
    }

    const user = verifyUserToken(token);

    //@ts-ignore
    req.user = user;
    next();
  };
}

export function restrictToAuthenticatedUser() {
  return function (req: Request, res: Response, next: NextFunction) {
    // @ts-ignore
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized. Please log in to access this resource.",
      });
    }
    next();
  };
}
