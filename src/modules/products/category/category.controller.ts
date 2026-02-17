import { Request, Response, NextFunction } from "express";
import {
  createCategoryService,
  deleteCategoryService,
  getCategoryService,
  listCategoriesService,
  updateCategoryService,
  getCategoryTreeService,
  getCategoriesWithProductsService,
} from "./category.service";
import {
  categoryTreeQuerySchema,
  productFilterQuerySchema,
} from "./category.validation";
import { createJsonResponse } from "../../../utils";
import { HttpStatus, Messages } from "../../../constants";
import { getAuthenticatedUser } from "../../auth";

export async function createCategoryController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const category = await createCategoryService(user, req.body);
    return res.status(HttpStatus.CREATED).json(
      createJsonResponse(true, Messages.CATEGORY.CREATE_SUCCESS, {
        category,
      })
    );
  } catch (err: any) {
    next(err);
  }
}

export async function listCategoriesController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const categories = await listCategoriesService();
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.CATEGORY.FETCH_SUCCESS, {
        categories,
      })
    );
  } catch (err: any) {
    next(err);
  }
}

export async function getCategoryController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const category = await getCategoryService(req.params.id);
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.CATEGORY.FETCH_SUCCESS, {
        category,
      })
    );
  } catch (err: any) {
    next(err);
  }
}

export async function updateCategoryController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const updatedCategory = await updateCategoryService(
      user,
      req.params.id,
      req.body
    );
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.CATEGORY.UPDATE_SUCCESS, {
        category: updatedCategory,
      })
    );
  } catch (err: any) {
    next(err);
  }
}

export async function deleteCategoryController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    await deleteCategoryService(user, req.params.id);
    return res
      .status(HttpStatus.OK)
      .json(createJsonResponse(true, Messages.CATEGORY.DELETE_SUCCESS, null));
  } catch (err: any) {
    next(err);
  }
}

export async function getCategoryTreeController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.log("getCategoryTreeController called");
  try {
    const parsedQuery = categoryTreeQuerySchema.parse(req.query);
    const { type, parent_id } = parsedQuery;

    const tree = await getCategoryTreeService(type, parent_id ?? null);

    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.CATEGORY.FETCH_SUCCESS, {
        categories_tree: tree,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function getCategoriesWithProductsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsedQuery = productFilterQuerySchema.parse(req.query);
    const { category_ids } = parsedQuery;
    const data = await getCategoriesWithProductsService(category_ids);

    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.CATEGORY.FETCH_SUCCESS, {
        categories_with_products: data,
      })
    );
  } catch (err) {
    next(err);
  }
}
