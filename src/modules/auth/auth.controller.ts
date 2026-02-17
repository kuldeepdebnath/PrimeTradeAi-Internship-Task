import { Request, Response, NextFunction } from "express";
import { login, registerUser } from "./auth.service";
import { createJsonResponse } from "../../utils";
import { HttpStatus, Messages } from "../../constants";

async function registerUserController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await registerUser(req.body);
    res.cookie("auth_token", result.token, result.cookieOptions);
    res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.AUTH.REGISTER_SUCCESS, {
        user: result.user,
      })
    );
  } catch (err: any) {
    next(err);
  }
}

async function loginController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const result = await login(req.body);
    res.cookie("auth_token", result.token, result.cookieOptions);
    res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.AUTH.LOGIN_SUCCESS, {
        user: result.user,
      })
    );
  } catch (err: any) {
    next(err);
  }
}

export default { registerUserController, loginController };
