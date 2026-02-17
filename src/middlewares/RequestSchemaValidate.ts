import { Request, Response, NextFunction } from "express";
import { z, ZodError } from "zod";
import { ValidationException } from "../exceptions/ValidationException";
import { HttpStatus, Messages } from "../constants";
import { ApiException } from "../exceptions";

export function validateSchema<T>(
  schema: z.ZodType<T>,
  source: "body" | "query" | "params" = "body"
) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse(req[source]);
      next();
    } catch (err: any) {
      if (err instanceof ZodError) {
        throw new ValidationException(
          HttpStatus.BAD_REQUEST,
          Messages.GENERAL.VALIDATION_ERROR,
          err.message
        );
      }
      throw new ApiException(
        HttpStatus.INTERNAL_SERVER_ERROR,
        Messages.GENERAL.SERVER_ERROR,
        err.message
      );
    }
  };
}
