import { handlePrismaError } from "../../exceptions";
import prisma from "../../config/database";
import { OtpEmailInputSchema, POtpChannel, POtpType } from "./otp.types";
export class OtpRepository {
  // check the otp request count based on min, hours, day
  static async checkOtpRequestCount(
    type: string,
    channel: string,
    identifier: string,
    time: "ONE_MIN" | "ONE_HOUR" | "ONE_DAY"
  ) {
    try {
      const NOW = new Date();
      const WINDOW_MAP = {
        ONE_MIN: new Date(NOW.getTime() - 1 * 60 * 1000),
        ONE_HOUR: new Date(NOW.getTime() - 60 * 60 * 1000),
        ONE_DAY: new Date(NOW.getTime() - 24 * 60 * 60 * 1000),
      };
      const timeThreshold = WINDOW_MAP[time];
      const where: any = {
        type,
        channel,
        created_at: { gte: timeThreshold },
      };
      if (channel === "EMAIL") {
        where.email = identifier;
      } else if (channel === "SMS" || channel === "WHATSAPP") {
        const num = Number(identifier);
        where.phone = num;
      }
      return prisma.otp.count({ where });
    } catch (error) {
      handlePrismaError(error);
    }
  }
  /**
   * Now this function create the only otp for emails.
   * @param data this the input data to create the email data
   * @returns Promise based new create otp record
   */
  static async create(data: OtpEmailInputSchema) {
    try {
      return await prisma.otp.create({
        data: {
          ...data,
        },
      });
    } catch (error) {
      handlePrismaError(error);
    }
  }
  /**
   * This delete record from otp table based on otp primary key
   * @param otpId This is the otp id primary key
   * @returns Promise void
   */
  static async deleteOtpById(otpId: string) {
    try {
      await prisma.otp.delete({
        where: { id: otpId },
      });
    } catch (error) {
      handlePrismaError(error);
    }
  }
  /**
   * Get the leates otp requested by the user
   * @param params
   * @returns
   */
  static async getLatestOtp(params: {
    email?: string;
    phone?: string;
    type: POtpType;
    channel: POtpChannel;
  }) {
    try {
      return prisma.otp.findFirst({
        where: {
          ...(params.email ? { email: params.email } : {}),
          ...(params.phone ? { phone: params.phone } : {}),
          type: params.type,
          channel: params.channel,
        },
        orderBy: { created_at: "desc" },
      });
    } catch (error) {
      handlePrismaError(error);
    }
  }
  /**
   * Increase the otp failed attempt count
   * @param otpId
   */
  static async incrementVerifyCount(otpId: string) {
    try {
      await prisma.otp.update({
        where: { id: otpId },
        data: { verify_count: { increment: 1 } },
      });
    } catch (error) {
      handlePrismaError(error);
    }
  }
  /**
   * Mark a Otp to be consumed via user
   * @param otpId
   */
  static async consumeOtp(otpId: string) {
    try {
      await prisma.otp.update({
        where: { id: otpId },
        data: {
          consumed_at: new Date(),
        },
      });
    } catch (error) {
      handlePrismaError(error);
    }
  }
}
