import { UnitType } from "../../../generated/prisma";
import prisma from "../../config/database";
import { handlePrismaError } from "../../exceptions";

export async function findAllUnits(type?: UnitType) {
  try {
    return await prisma.unit.findMany({
      where: type ? { type } : undefined,
      orderBy: { name: "asc" },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}


export async function findUnitById(id: string) {
  try {
    return await prisma.unit.findUnique({
      where: { id },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}
