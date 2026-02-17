import bcrypt from "bcryptjs";
import { OtpEmailInputSchema, POtpChannel, POtpType } from "./otp.types";
import { config } from "../../config/env";
export class OtpDomain {
  /**
   * This generate the alphanumeric 6-digit otp default, we can set any number of length
   * @param length this is the length of the otp we define
   * @returns String of alpha-numeric otp
   */
  static generateAlphaNumericOtp(length = 6) {
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let otp = "";
    for (let i = 0; i < length; i++) {
      otp += chars[Math.floor(Math.random() * chars.length)];
    }
    return otp;
  }
  static async hashOtp(otp: string) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(otp, salt);
    return hash;
  }
  static async compareOtp(incomingOtp: string, hashOtp: string) {
    return await bcrypt.compare(incomingOtp, hashOtp);
  }
  static createOtpInput(
    email: string,
    otp_hash: string,
    channel: POtpChannel,
    type: POtpType
  ): OtpEmailInputSchema {
    const NOW = Date.now();
    const expiresAt = new Date(NOW + config.OTP_EXPIRY_MINUTES * 60 * 1000);
    const input = {
      email: email!,
      otp_hash,
      channel,
      type,
      expires_at: expiresAt,
    };
    return input;
  }
}
