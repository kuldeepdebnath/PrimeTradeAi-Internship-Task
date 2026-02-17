import { NextFunction, Request, Response } from "express";
import { OtpService } from "./otp.service";
import { createJsonResponse } from "../../utils";
import { HttpStatus, Messages } from "../../constants";

export class OtpController {
  static async sendOtp(req: Request, res: Response, next: NextFunction) {
    try {
      const otpResponse = await OtpService.otpSendService(req.body);
      res
        .status(HttpStatus.OK)
        .json(createJsonResponse(true, Messages.OTP.SEND.SENT_SUCCESS));
    } catch (error) {
      next(error);
    }
  }
  static async verifyOtp(req: Request, res: Response, next: NextFunction) {}
}
