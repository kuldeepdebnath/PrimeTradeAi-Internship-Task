import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findByEmail, createUser } from "./auth.repository";
import {
  getSpecificRoleDetails,
  assignRoleToUser,
} from "../roles/role.repository";
import { AuthException, ValidationException } from "../../exceptions";
import { HttpStatus, Messages } from "../../constants";
import { LoginDto, RegisterUserDto } from "./auth.validation";
import { cacheUserAuthz } from "../../utils";
import { config } from "../../config/env";
import { generateCookieOptions } from "../../config/cookie";
import { getUserWithoutExposeAllDetailsUsingId } from "./auth.usecase";
import { OtpService } from "../otp/otp.service";

const JWT_SECRET = config.JWT_SECRET || "dev-secret";

async function hashPassword(password: string) {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  return hash;
}

export async function registerUser(data: RegisterUserDto) {
  const { first_name, last_name, email, phone, otp, type, channel } = data;
  const NOW = new Date();
  if (!otp) {
    throw new AuthException(
      HttpStatus.BAD_REQUEST,
      Messages.OTP.GENERAL.OTP_REQUIRED
    );
  }
  await OtpService.verifyOtpService({
    email,
    channel,
    type,
    otp,
  });

  const user = await createUser({
    first_name,
    last_name,
    email,
    phone,
    is_email_verified: true,
    email_verified_at: NOW,
  });

  const customerRole = await getSpecificRoleDetails("customer");

  if (!customerRole) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.ROLE.NOT_FOUND("customer")
    );
  }

  await assignRoleToUser(user.id, customerRole.id);

  await cacheUserAuthz(user.id);

  const token = jwt.sign(
    { id: user.id, email: user.email, isEmailVerified: user.is_email_verified },
    JWT_SECRET,
    {
      expiresIn: "72h",
    }
  );

  const partialUserDetails = await getUserWithoutExposeAllDetailsUsingId(
    user.id
  );

  const cookieOptions = generateCookieOptions({
    secure: config.NODE_ENV === "production",
  });

  return { user: partialUserDetails, token, cookieOptions };
}

export async function login(data: LoginDto) {
  const user = await findByEmail(data.email);
  if (!user) {
    throw new AuthException(
      HttpStatus.UNAUTHORIZED,
      Messages.AUTH.LOGIN_FAILED
    );
  }

  if (data.method === "PASSWORD") {
    if (!user.password) {
      throw new AuthException(
        HttpStatus.BAD_REQUEST,
        Messages.OTP.GENERAL.USE_OTP
      );
    }
    if (!data.password) {
      throw new AuthException(
        HttpStatus.BAD_REQUEST,
        "Password is required for password login"
      );
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new AuthException(
        HttpStatus.UNAUTHORIZED,
        Messages.AUTH.LOGIN_FAILED
      );
    }
  }
  if (data.method === "OTP") {
    if (!data.otp) {
      throw new AuthException(
        HttpStatus.BAD_REQUEST,
        "OTP is required for otp login"
      );
    }
    await OtpService.verifyOtpService({
      email: data.email,
      channel: data.channel,
      type: data.type,
      otp: data.otp,
    });
  }

  await cacheUserAuthz(user.id);

  const remember30DaysOr72h = data.is_remember ? "30d" : "72h";
  const token = jwt.sign(
    { id: user.id, email: user.email, isEmailVerified: user.is_email_verified },
    JWT_SECRET,
    {
      expiresIn: remember30DaysOr72h,
    }
  );

  const partialUserDetails = await getUserWithoutExposeAllDetailsUsingId(
    user.id
  );

  const cookieOptions = generateCookieOptions({
    secure: config.NODE_ENV === "production",
    isRemember: data.is_remember,
  });

  return { user: partialUserDetails, token, cookieOptions };
}
