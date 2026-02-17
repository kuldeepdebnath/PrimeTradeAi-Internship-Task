import { OtpDomain } from "./otp.domain";
import { OtpRateLimiter } from "./otp.ratelimiter";
import { OtpUsecase } from "./otp.usecase";
import { otpDto, otpVerifyDto } from "./otp.validation";

export class OtpService {
  static async otpSendService(body: otpDto) {
    const { email, channel, type } = body;
    await OtpRateLimiter.checkSendLimit(type, channel, email);
    const otp = OtpDomain.generateAlphaNumericOtp();
    const otpData = await OtpUsecase.createOtpInRepository(
      email,
      type,
      channel,
      otp
    );
    await OtpUsecase.sendOtpInMail(email, otpData.id, channel, type, otp);
    return otpData;
  }
  static async verifyOtpService(body: otpVerifyDto) {
    const { channel, email, otp, type } = body;
    const otpRecord = await OtpUsecase.getTheNewRequestedOtp(
      type,
      channel,
      email
    );
    await OtpRateLimiter.checkVerifyLimit(otpRecord);
    await OtpRateLimiter.checkOtpConsumed(otpRecord);
    await OtpRateLimiter.checkOtpExpiry(otpRecord);
    const isValidOtp = await OtpUsecase.matchOtp(otp, otpRecord);
    if (!isValidOtp) {
      await OtpUsecase.incrementWrongAttempt(otpRecord);
    }
    await OtpUsecase.markOtpConsume(otpRecord);
    return true;
  }
}
