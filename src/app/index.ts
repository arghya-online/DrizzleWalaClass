import express from "express";

export function createApplication(): Express.Application {
  const app = express();

  //Middlewares

  //Routes
  app.get("/", (req, res) => {
    res.send("i love sumedha");
  });

  return app;
}
