import { ValidationException } from "../../exceptions";
import { Messages, HttpStatus } from "../../constants";
import { OtpRepository } from "./otp.repository";

export class OtpRateLimiter {
  static MAX_PER_MINUTE = 1;
  static MAX_PER_HOUR = 3;
  static MAX_PER_DAY = 5;
  static MAX_VERIFY_ATTEMPTS = 5;
  static async checkSendLimit(
    type: string,
    channel: string,
    identifier: string
  ) {
    const MIN_COUNT = await OtpRepository.checkOtpRequestCount(
      type,
      channel,
      identifier,
      "ONE_MIN"
    );
    const HRS_COUNT = await OtpRepository.checkOtpRequestCount(
      type,
      channel,
      identifier,
      "ONE_HOUR"
    );
    const DAY_COUNT = await OtpRepository.checkOtpRequestCount(
      type,
      channel,
      identifier,
      "ONE_DAY"
    );

    if (MIN_COUNT >= this.MAX_PER_MINUTE)
      throw new ValidationException(
        HttpStatus.FORBIDDEN,
        Messages.OTP.SEND.TOO_MANY_REQUESTS_MINUTE
      );
    if (HRS_COUNT >= this.MAX_PER_HOUR)
      throw new ValidationException(
        HttpStatus.FORBIDDEN,
        Messages.OTP.SEND.TOO_MANY_REQUESTS_HOUR
      );
    if (DAY_COUNT >= this.MAX_PER_DAY)
      throw new ValidationException(
        HttpStatus.FORBIDDEN,
        Messages.OTP.SEND.TOO_MANY_REQUESTS_DAY
      );
  }

  static async checkVerifyLimit(otpRecord: any) {
    if (otpRecord.verify_count >= this.MAX_VERIFY_ATTEMPTS) {
      throw new ValidationException(
        HttpStatus.FORBIDDEN,
        Messages.OTP.VERIFY.TOO_MANY_ATTEMPTS
      );
    }
  }
  static async checkOtpConsumed(otpRecord: any) {
    if (otpRecord.consumed_at) {
      throw new ValidationException(
        HttpStatus.BAD_REQUEST,
        Messages.OTP.VERIFY.EXPIRED_OTP
      );
    }
  }
  static async checkOtpExpiry(otpRecord: any) {
    const NOW = new Date();
    if (otpRecord.expires_at < NOW) {
      throw new ValidationException(
        HttpStatus.BAD_REQUEST,
        Messages.OTP.VERIFY.EXPIRED_OTP
      );
    }
  }
}
