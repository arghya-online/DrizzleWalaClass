import express from "express";
import type { Express } from "express";
import { authRouter } from "./auth/routes";

export function createApplication(): Express.Application {
  const app = express();

  //Middlewares
  app.use(express.json());

  //Routes
  app.get("/", (req, res) => {
    res.send({ message: "Welcome to DrizzleWalaClass API!" });
  });

  app.use("/auth", authRouter);

  return app;
}
