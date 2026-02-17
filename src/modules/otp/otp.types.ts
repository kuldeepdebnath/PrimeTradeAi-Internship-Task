import { OtpType, OtpChannel, Otp } from "../../../generated/prisma";

export const OtpTypeSchema = OtpType;
export const OtpChannelSchema = OtpChannel;
export type POtpType = OtpType
export type POtpChannel = OtpChannel;
export type OtpSchema = Otp;
export type OtpEmailInputSchema = Pick<
  OtpSchema,
  "email" | "otp_hash" | "channel" | "expires_at" | "type"
>;
