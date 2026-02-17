import { z } from "zod";
import { OtpChannelSchema, OtpTypeSchema } from "../otp/otp.types";

export const loginSchema = z.object({
  email: z
    .email({ error: "Please enter valida email" })
    .max(255, "Email too long"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(32, "Password must be at last 32 characters")
    .optional(),
  is_remember: z.boolean().optional(),
  method: z.enum(["OTP", "PASSWORD"]),
  type: z.enum(OtpTypeSchema),
  channel: z.enum(OtpChannelSchema),
  otp: z.string().min(6, "OTP is too short").max(6, "OTP is too big").optional(),
});

export const registerUserRequestSchema = loginSchema
  .omit({
    method: true,
    password: true,
  })
  .extend({
    first_name: z
      .string()
      .min(2, "First name too short")
      .max(100, "First name too long"),
    last_name: z
      .string()
      .min(2, "Last name too short")
      .max(100, "Last name too long"),
    phone: z
      .string()
      .regex(/^\d{10}$/, "Phone number must be 10 digits")
      .transform((val) => BigInt(val)),
  });

export const createUserSchema = z.object({
  email: z
    .email({ error: "Please enter valida email" })
    .max(255, "Email too long"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(32, "Password must be at last 32 characters")
    .optional(),
  first_name: z
    .string()
    .min(2, "First name too short")
    .max(100, "First name too long"),
  last_name: z
    .string()
    .min(2, "Last name too short")
    .max(100, "Last name too long"),
  phone: z
    .string()
    .regex(/^\d{10}$/, "Phone number must be 10 digits")
    .transform((val) => BigInt(val)),
  is_email_verified: z.boolean(),
  email_verified_at: z.date(),
});

export const jwtUserSchema = z.object({
  id: z.uuid("Invalid user id in token"),
  email: z.email().optional(),
  isEmailVerified: z.boolean().optional(),
  iat: z.number().optional(),
  exp: z.number().optional(),
});

export type LoginDto = z.infer<typeof loginSchema>;
export type CreateUserDto = z.infer<typeof createUserSchema>;
export type JwtUser = z.infer<typeof jwtUserSchema>;
export type RegisterUserDto = z.infer<typeof registerUserRequestSchema>;
