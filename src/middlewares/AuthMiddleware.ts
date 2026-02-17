import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthException } from "../exceptions";
import { HttpStatus, Messages } from "../constants";
import { jwtUserSchema } from "../modules/auth/auth.validation";
import { config } from "../config/env";

export function authMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  const token = req.cookies?.auth_token;

  if (!token) {
    throw new AuthException(
      HttpStatus.UNAUTHORIZED,
      Messages.AUTH.UNAUTHORIZED
    );
  }

  try {
    const secret = config.JWT_SECRET as string;
    const decoded = jwt.verify(token, secret);
    const user = jwtUserSchema.parse(decoded);
    req.user = user;
    next();
  } catch (err) {
    throw new AuthException(
      HttpStatus.UNAUTHORIZED,
      Messages.AUTH.UNAUTHORIZED
    );
  }
}
