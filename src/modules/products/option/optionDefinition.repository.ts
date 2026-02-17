import prisma from "../../../config/database";
import { handlePrismaError } from "../../../exceptions";
import {
  CreateOptionDefinitionDto,
  UpdateOptionDefinitionDto,
} from "./optionDefinition.validation";

export async function createOptionDefinition(data: CreateOptionDefinitionDto) {
  try {
    return await prisma.optionDefinition.create({ data });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findAllOptionDefinitions() {
  try {
    return await prisma.optionDefinition.findMany({
      include: {
        optionValues: true,
        metadataSchema: true,
      },
      orderBy: { created_at: "desc" },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findOptionDefinitionById(id: string) {
  try {
    return await prisma.optionDefinition.findUnique({
      where: { id },
      include: {
        optionValues: true,
        metadataSchema: true,
      },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function updateOptionDefinition(
  id: string,
  data: UpdateOptionDefinitionDto
) {
  try {
    return await prisma.optionDefinition.update({ where: { id }, data });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function deleteOptionDefinition(id: string) {
  try {
    return await prisma.optionDefinition.delete({ where: { id } });
  } catch (error) {
    handlePrismaError(error);
  }
}
