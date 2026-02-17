import {
  createProduct,
  deleteProduct,
  findAllProducts,
  findProductById,
  updateProduct,
  findProductsByCategories,
} from "./product.repository";

import { CreateProductDto, UpdateProductDto } from "./product.validation";
import { JwtUser } from "../../auth/auth.validation";
import { ValidationException } from "../../../exceptions";
import { HttpStatus, Messages } from "../../../constants";
import { hasPermission } from "../../roles";
import { normalizeSlug, convertDecimal } from "../../../utils";

export async function createProductService(
  user: JwtUser,
  data: CreateProductDto
) {
  const allowed = await hasPermission(user.id, "product.create");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.AUTH.UNAUTHORIZED
    );
  }

  const { slug, ...rest } = data;
  const normalizedSlug = slug ? normalizeSlug(slug) : "";

  const productData = {
    ...rest,
    slug: normalizedSlug,
  };

  const product = await createProduct(productData);

  if (!product) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.PRODUCT.NOT_FOUND
    );
  }

  return product;
}

export async function listProductsService(
  categoryIds: string[],
  match: "all" | "any" = "any"
) {
  if (!categoryIds || categoryIds.length === 0) {
    const products = await findAllProducts();
    return products;
  }

  const products = await findProductsByCategories(categoryIds, match);
  return products;
}

export async function getProductService(id: string) {
  const product = await findProductById(id);
  if (!product) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.PRODUCT.NOT_FOUND
    );
  }
  return product;
}

export async function updateProductService(
  user: JwtUser,
  id: string,
  data: UpdateProductDto
) {
  const allowed = await hasPermission(user.id, "product.update");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.AUTH.UNAUTHORIZED
    );
  }

  await getProductService(id);
  const { slug, ...rest } = data;
  const normalizedSlug = slug ? normalizeSlug(slug) : "";

  const productData = {
    ...rest,
    slug: normalizedSlug,
  };

  const product = await updateProduct(id, productData);

  if (!product) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.PRODUCT.NOT_FOUND
    );
  }

  return product;
}

export async function deleteProductService(user: JwtUser, id: string) {
  const allowed = await hasPermission(user.id, "product.delete");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.AUTH.UNAUTHORIZED
    );
  }

  await getProductService(id);
  return deleteProduct(id);
}
