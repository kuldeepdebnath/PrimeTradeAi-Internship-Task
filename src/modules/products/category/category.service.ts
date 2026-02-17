import {
  createCategory,
  deleteCategory,
  findAllCategories,
  findCategoryById,
  updateCategory,
  getCategoryTree,
  getNavbarCategoryTree,
  getCategoriesWithProductsAndVariants,
} from "./category.repository";
import { hasPermission } from "../../roles";
import {
  CreateCategoryDto,
  UpdateCategoryDto,
  categoryIdParamSchema,
} from "./category.validation";
import { JwtUser } from "../../auth/auth.validation";
import { ValidationException } from "../../../exceptions";
import { HttpStatus, Messages } from "../../../constants";
import { normalizeSlug } from "../../../utils";

export async function createCategoryService(
  user: JwtUser,
  data: CreateCategoryDto
) {
  const allowed = await hasPermission(user.id, "category.create");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.CATEGORY.NO_PERMISSION
    );
  }

  const normalizedData: CreateCategoryDto = {
    ...data,
    slug: normalizeSlug(data.slug),
    name: data.name.trim(),
  };

  return createCategory(normalizedData);
}

export async function listCategoriesService() {
  return findAllCategories();
}

export async function getCategoryService(id: string) {
  const category = await findCategoryById(id);
  if (!category) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.CATEGORY.NOT_FOUND
    );
  }
  return category;
}

export async function updateCategoryService(
  user: JwtUser,
  id: string,
  data: UpdateCategoryDto
) {
  const allowed = await hasPermission(user.id, "category.update");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.CATEGORY.NO_PERMISSION
    );
  }

  const normalizedData: UpdateCategoryDto = {
    ...data,
    slug: normalizeSlug(data.slug || ""),
    name: data.name?.trim(),
  };

  return updateCategory(id, normalizedData);
}

export async function deleteCategoryService(user: JwtUser, id: string) {
  const allowed = await hasPermission(user.id, "category.delete");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.CATEGORY.NO_PERMISSION
    );
  }

  return deleteCategory(id);
}

export async function getCategoryTreeService(
  type: string | null = null,
  parentId: string | null = null
) {
  let validParentId: string | null = null;

  if (parentId) {
    const parsed = categoryIdParamSchema.safeParse({ id: parentId });
    if (!parsed.success) {
      throw new ValidationException(
        HttpStatus.BAD_REQUEST,
        Messages.GENERAL.VALIDATION_ERROR
      );
    }
    validParentId = parsed.data.id;
  }

  let tree;
  if (type === "nav") {
    tree = await getNavbarCategoryTree(validParentId);
  } else {
    tree = await getCategoryTree(validParentId);
  }

  if (!tree || tree.length === 0) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.CATEGORY.NOT_FOUND
    );
  }
  return tree;
}

export async function getCategoriesWithProductsService(
  categoryIds: string[] = []
) {
  if (!categoryIds || categoryIds.length === 0) {
    return [];
  }

  const data = await getCategoriesWithProductsAndVariants(categoryIds);

  if (!data || data.length === 0) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.CATEGORY.NOT_FOUND
    );
  }

  const transformed = data.map((category: any) => ({
    ...category,
    products: category.products,
  }));

  return transformed;
}

//----------------------
/*
  Helper Function Block
*/
//----------------------
