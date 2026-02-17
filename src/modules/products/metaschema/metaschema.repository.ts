import prisma from "../../../config/database";
import { handlePrismaError } from "../../../exceptions";

export async function findAllMetaSchemas() {
  try {
    return await prisma.metadataSchema.findMany({
      orderBy: { created_at: "desc" },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findMetaSchemaById(id: string) {
  try {
    return await prisma.metadataSchema.findUnique({
      where: { id },
      include: {
        optionDefinitions: {
          select: { id: true, name: true, display_name: true },
        },
      },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}
