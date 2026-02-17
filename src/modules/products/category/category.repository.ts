import prisma from "../../../config/database";
import { CreateCategoryDto, UpdateCategoryDto } from "./category.validation";
import {
  CREATE_GET_CATEGORY_TREE_FUNCTION_SQL,
  CREATE_GET_NAVBAR_CATEGORY_TREE_FUNCTION_SQL,
} from "./category.repository.raw";
import {
  CategoryTreeResponse,
  NavCategoryTreeResponse,
} from "./category.validation";
import { handlePrismaError } from "../../../exceptions";

export async function findAllCategories() {
  try {
    return await prisma.category.findMany({
      include: { children: true },
      orderBy: { created_at: "desc" },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function findCategoryById(id: string) {
  try {
    return await prisma.category.findUnique({
      where: { id },
      include: { children: true },
    });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function createCategory(data: CreateCategoryDto) {
  try {
    return await prisma.category.create({ data });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function updateCategory(id: string, data: UpdateCategoryDto) {
  try {
    return await prisma.category.update({ where: { id }, data });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function deleteCategory(id: string) {
  try {
    return await prisma.category.delete({ where: { id } });
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function getCategoryTree(
  parentId: string | null = null
): Promise<CategoryTreeResponse> {
  try {
    await ensureCategoryTreeFunction();
    const query = `SELECT get_category_tree($1::uuid) AS jsonb_agg;`;
    const result = await prisma.$queryRawUnsafe<
      Array<{ jsonb_agg: CategoryTreeResponse | null }>
    >(query, parentId);

    const tree = result[0]?.jsonb_agg ?? [];
    return tree;
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function getNavbarCategoryTree(
  parentId: string | null = null
): Promise<NavCategoryTreeResponse> {
  try {
    await ensureNavbarCategoryTreeFunction();
    const query = `SELECT get_navbar_category_tree($1::uuid) AS jsonb_agg;`;
    const result = await prisma.$queryRawUnsafe<
      Array<{ jsonb_agg: NavCategoryTreeResponse | null }>
    >(query, parentId);

    return result[0]?.jsonb_agg ?? [];
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function ensureNavbarCategoryTreeFunction() {
  try {
    await prisma.$executeRawUnsafe(
      CREATE_GET_NAVBAR_CATEGORY_TREE_FUNCTION_SQL
    );
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function ensureCategoryTreeFunction() {
  try {
    await prisma.$executeRawUnsafe(CREATE_GET_CATEGORY_TREE_FUNCTION_SQL);
  } catch (error) {
    handlePrismaError(error);
  }
}

export async function getCategoriesWithProductsAndVariants(categoryIds: string[]) {
  try {
    return await prisma.category.findMany({
      where: {
        id: { in: categoryIds },
        is_active: true,
      },
      orderBy: { display_order: "asc" },
      include: {
        products: {
          where: {
            product: {
              is_active: true,
            },
          },
          include: {
            product: {
              include: {
                categories: {
                  include: {
                    category: true,
                  },
                },
                brands: true,
                tags: true,
                variants: {
                  include: {
                    variantOptions: {
                      include: {
                        optionValue: {
                          include: {
                            optionDefinition: true,
                          },
                        },
                      },
                    },
                    media: true,
                    weightUnit: true,
                    lengthUnit: true,
                    widthUnit: true,
                    heightUnit: true,
                  },
                },
                media: true,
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


export async function getCategoriesWithProducts(categoryIds: string[]) {
  try {
    return await prisma.category.findMany({
      where: {
        id: { in: categoryIds },
        is_active: true,
      },
      orderBy: { display_order: "asc" },
      include: {
        products: {
          where: {
            product: {
              is_active: true,
            },
          },
          include: {
            product: {
              include: {
                categories: {
                  include: {
                    category: true,
                  },
                },
                brands: true,
                tags: true,
                media: true,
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

