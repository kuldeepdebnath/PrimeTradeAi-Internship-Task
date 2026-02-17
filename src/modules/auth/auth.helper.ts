import type { Request } from "express";
import type { JwtUser } from "./auth.validation";
import { ValidationException } from "../../exceptions";
import { HttpStatus, Messages } from "../../constants";

//-----------
/*
  Helper functions
*/
//-----------

export function getAuthenticatedUser(req: Request): JwtUser {
  if (!req.user || !req.user.id) {
    throw new ValidationException(HttpStatus.UNAUTHORIZED, Messages.AUTH.UNAUTHORIZED);
  }
  return req.user;
}