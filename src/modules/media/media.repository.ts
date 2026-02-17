import prisma from "../../config/database";
import { handlePrismaError } from "../../exceptions";
import { MediaInput, MediaVariantInput } from "./media.validation";

export async function createMediaRecord(data: MediaInput) {
  try {
    return await prisma.media.create({ data });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function createMediaVariantRecord(data: MediaVariantInput) {
  try {
    return await prisma.mediaVariant.create({ data });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findMediaById(id: string) {
  try {
    return await prisma.media.findUnique({
      where: { id },
      include: { variants: true },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function listAllMediaWithoutVariant() {
  try {
    return await prisma.media.findMany({
      orderBy: { created_at: "desc" },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function listAllMedia() {
  try {
    return await prisma.media.findMany({
      orderBy: { created_at: "desc" },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function deleteMedia(id: string) {
  try {
    return await prisma.media.delete({ where: { id } });
  } catch (error) {
    handlePrismaError(error);
  }
}

