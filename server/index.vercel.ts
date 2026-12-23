import app from "./src/app";
import { Request, Response } from "express";

module.exports = (req: Request, res: Response) => {
  return app(req, res);
};
