import { Router } from "express";
import AuthController from "./auth.controller";
import { authMiddleware, validateSchema } from "../../middlewares";
import { loginSchema, registerUserRequestSchema } from "./auth.validation";
import { otpGenerateSchema } from "../otp/otp.validation";
import { OtpController } from "../otp/otp.controller";

const router = Router();

router.post(
  "/send-otp",
  validateSchema(otpGenerateSchema),
  OtpController.sendOtp
);
router.post(
  "/register",
  validateSchema(registerUserRequestSchema),
  AuthController.registerUserController
);
router.post(
  "/login",
  validateSchema(loginSchema),
  AuthController.loginController
);

router.get("/is-authenticated", authMiddleware, (req, res) => {
  return res.status(200).json({
    authenticated: true,
  });
});

export default router;
