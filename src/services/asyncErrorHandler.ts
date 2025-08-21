import { Request, Response, NextFunction, RequestHandler } from "express";

const asyncErrorHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
): RequestHandler => {
  return (req, res, next) => {
    fn(req, res, next).catch((err) => {
      console.error("Caught by asyncErrorHandler:", err);
      res.status(500).json({
        message: err.message,
        fullError: err,
      });
    });
  };
};

export default asyncErrorHandler;
