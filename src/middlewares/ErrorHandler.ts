import { Request, Response, NextFunction } from "express";
import { ApiException } from "../exceptions";
import { HttpStatus } from "../constants/httpStatus";
import { Messages } from "../constants/messages";

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error("from middleware", err);
  
  const status = err.statusCode || HttpStatus.INTERNAL_SERVER_ERROR;
  const message = err.message || Messages.GENERAL.SERVER_ERROR;
  const details = err.data || null;

  if (err instanceof ApiException) {
    return res.status(status).json({
      success: false,
      message: message,
      details: details,
    });
  }

  res.status(status).json({
    success: false,
    message: message,
  });
}
