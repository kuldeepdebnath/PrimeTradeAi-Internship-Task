import { handlePrismaError } from "../../exceptions";
import prisma from "../../config/database";
import { CreateUserDto } from "./auth.validation";

export async function findByEmail(email: string) {
  try {
    return await prisma.user.findUnique({
      where: { email },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function createUser(data: CreateUserDto) {
  try {
    return await prisma.user.create({ data });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function getUserByIdPartialDetails(userId: string) {
  try {
    return await prisma.user.findUnique({
      where: { id: userId },
      omit: {
        id: true,
        created_at: true,
        deleted_at: true,
        email_verified_at: true,
        password: true,
        updated_at: true,
        phone_verified_at: true,
        email: true,
        phone: true,
        is_phone_verified: true
      },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}
