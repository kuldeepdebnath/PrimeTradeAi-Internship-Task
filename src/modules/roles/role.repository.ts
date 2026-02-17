import { handlePrismaError } from "../../exceptions";
import prisma from "../../config/database";

export async function userWithRoleAndPermission(userId: string) {
  try {
    return await prisma.user.findUnique({
      where: { id: userId },
      include: {
        roles: {
          include: {
            role: {
              include: {
                permissions: {
                  include: {
                    permission: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function getSpecificRoleDetails(roleName: string) {
  try {
    return await prisma.role.findUnique({ where: { code: roleName } });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function assignRoleToUser(userId: string, roleId: string) {
    try {
      return await prisma.userRole.create({
        data: {
          user_id: userId,
          role_id: roleId,
        },
      });
    } catch (error) {
      handlePrismaError(error);
    }
}
