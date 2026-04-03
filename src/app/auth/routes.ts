import express from "express";
import type { Router } from "express";

import AuthenticationController from "./constroller";
import {
  authenticationMiddleware,
  restrictToAuthenticatedUser,
} from "../middleware/auth-middleware";

const authenticationController = new AuthenticationController();

export const authRouter: Router = express.Router();

authRouter.post(
  "/sign-up",
  authenticationController.handleSignUp.bind(authenticationController),
);
authRouter.post(
  "/sign-in",
  authenticationController.handleSignIn.bind(authenticationController),
);
authRouter.get(
  "/me",
  authenticationMiddleware(),
  restrictToAuthenticatedUser(),
  authenticationController.handleMe.bind(authenticationController),
);
