import z from "zod";
import { OtpChannelSchema, OtpTypeSchema } from "./otp.types";

export const otpGenerateSchema = z.object({
  email: z.email(),
  type: z.enum(OtpTypeSchema),
  channel: z.enum(OtpChannelSchema),
});

export const verifyOtpSchema = otpGenerateSchema.extend({
  otp: z.string().min(6, "OTP is too short").max(6, "OTP is too big"),
});

export type otpDto = z.infer<typeof otpGenerateSchema>;
export type otpVerifyDto = z.infer<typeof verifyOtpSchema>;
