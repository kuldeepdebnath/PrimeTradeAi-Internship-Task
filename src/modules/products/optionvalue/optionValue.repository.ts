import prisma from "../../../config/database";
import { handlePrismaError } from "../../../exceptions";
import {
  CreateOptionValueDto,
  UpdateOptionValueDto,
} from "./optionValue.validation";

export async function createOptionValue(data: CreateOptionValueDto) {
  try {
    return await prisma.optionValue.create({ data });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findAllOptionValues() {
  try {
    return await prisma.optionValue.findMany({
      include: {
        optionDefinition: {
          include: {
            metadataSchema: true,
          },
        },
      },
      orderBy: { created_at: "desc" },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findOptionValueById(id: string) {
  try {
    return await prisma.optionValue.findUnique({
      where: { id },
      include: { optionDefinition: true },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function updateOptionValue(
  id: string,
  data: UpdateOptionValueDto
) {
  try {
    return await prisma.optionValue.update({
      where: { id },
      data,
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function deleteOptionValue(id: string) {
  try {
    return await prisma.optionValue.delete({ where: { id } });
  } catch (error) {
    handlePrismaError(error);
  }
}
