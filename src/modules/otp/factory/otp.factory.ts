import { MailService } from "../../../mail/MailService";
import { POtpChannel } from "../otp.types";

export class OtpProviderFactory {
  static getProvider(channel: POtpChannel) {
    switch (channel) {
      case "EMAIL":
        return MailService;
      // case "SMS":
      //   return new SmsOtpProvider();
      default:
        throw new Error(`Unsupported OTP channel: ${channel}`);
    }
  }
}
