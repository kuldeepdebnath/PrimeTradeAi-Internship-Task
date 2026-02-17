import prisma from "../../../config/database";
import { handlePrismaError } from "../../../exceptions";
import { CreateTagDto, UpdateTagDto, TagFilterQueryDto } from "./tag.validation";

/**
 * Fetch all tags (with optional config included)
 */
export async function findAllTags(filters?: TagFilterQueryDto) {
  try {
    const where: any = {};

    if (filters?.types && filters.types.length > 0) {
      where.type = { in: filters.types };
    }

    if (filters?.configFilters && Object.keys(filters.configFilters).length > 0) {
      where.config = { 
        is: { ...filters.configFilters }
      };
    }

    return await prisma.tag.findMany({
      where,
      include: { config: true },
      orderBy: { created_at: "desc" },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

/**
 * Find a single tag by ID (with related config and products)
 */
export async function findTagById(id: string) {
  try {
    return await prisma.tag.findUnique({
      where: { id },
      include: {
        config: true,
        products: {
          include: {
            product: true,
          },
        },
      },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

/**
 * Create a new tag (with optional nested TagConfig)
 */
export async function createTag(data: CreateTagDto) {
  try {
    const { config, ...tagData } = data;

    return await prisma.tag.create({
      data: {
        ...tagData,
        ...(config
          ? {
              config: {
                create: config,
              },
            }
          : {}),
      },
      include: { config: true },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

/**
 * Update a tag (with optional nested TagConfig update or create)
 */
export async function updateTag(id: string, data: UpdateTagDto) {
  try {
    const { config, ...tagData } = data;

    return await prisma.tag.update({
      where: { id },
      data: {
        ...tagData,
        ...(config
          ? {
              config: {
                upsert: {
                  update: config,
                  create: config,
                },
              },
            }
          : {}),
      },
      include: { config: true },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

/**
 * Delete a tag (and cascade delete its config if relation set)
 */
export async function deleteTag(id: string) {
  try {
    return await prisma.tag.delete({
      where: { id },
      include: { config: true },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}
