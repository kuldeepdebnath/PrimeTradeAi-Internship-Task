import { config } from "../../config/env";
import { HttpStatus, Messages } from "../../constants";
import { ValidationException } from "../../exceptions";
import { MailFormPrefix } from "../../mail/MailPrefixConstant";
import { OtpProviderFactory } from "./factory/otp.factory";
import { OtpDomain } from "./otp.domain";
import { formatType } from "./otp.helper";
import { OtpRepository } from "./otp.repository";
import { POtpChannel, POtpType } from "./otp.types";

export class OtpUsecase {
  static async sendOtpInMail(
    email: string,
    newOtpId: string,
    channel: POtpChannel,
    type: string,
    otp: string
  ) {
    const provider = OtpProviderFactory.getProvider(channel);
    try {
      await provider.sendTemplateMail(
        email,
        `Your <COMPANY> OTP Code for ${formatType(type)}`,
        "otp-template",
        {
          otp,
          validityMinutes: config.OTP_EXPIRY_MINUTES,
          company: {
            name: "<COMPANY>",
            logo: `${config.APP_URL}/assets/logo.webp`,
            supportEmail: "example-support@gmail.com",
          },
        },
        MailFormPrefix.SUPPORT
      );
    } catch (error) {
      await OtpUsecase.deleteOtpWhileMailSendFaild(newOtpId);
      throw new ValidationException(
        HttpStatus.BAD_REQUEST,
        Messages.OTP.GENERAL.INTERNAL_ERROR
      );
    }
  }

  static async createOtpInRepository(
    email: string,
    type: any,
    channel: any,
    otp: string
  ) {
    const hashOtp = await OtpDomain.hashOtp(otp);
    const inputData = OtpDomain.createOtpInput(email, hashOtp, channel, type);
    const newOtpRecord = await OtpRepository.create(inputData);
    return newOtpRecord;
  }
  static async deleteOtpWhileMailSendFaild(otpId: string) {
    await OtpRepository.deleteOtpById(otpId);
  }
  static async getTheNewRequestedOtp(
    type: POtpType,
    channel: POtpChannel,
    email?: string,
    phone?: string
  ) {
    const otpRecord = await OtpRepository.getLatestOtp({
      email,
      phone,
      type,
      channel,
    });
    if (!otpRecord) {
      throw new ValidationException(
        HttpStatus.BAD_REQUEST,
        Messages.OTP.VERIFY.INVALID_OTP
      );
    }
    return otpRecord;
  }
  static async matchOtp(otp: string, otpRecord: any) {
    return await OtpDomain.compareOtp(otp, otpRecord.otp_hash);
  }
  static async incrementWrongAttempt(otpRecord: any) {
    await OtpRepository.incrementVerifyCount(otpRecord.id);
    throw new ValidationException(
      HttpStatus.BAD_REQUEST,
      Messages.OTP.VERIFY.INVALID_OTP
    );
  }
  static async markOtpConsume(otpRecord: any) {
    return await OtpRepository.consumeOtp(otpRecord.id);
  }
}
