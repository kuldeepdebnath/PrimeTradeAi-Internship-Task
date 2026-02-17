import { Request, Response, NextFunction } from "express";
import {
  createProductService,
  deleteProductService,
  getProductService,
  listProductsService,
  updateProductService,
} from "./product.service";
import { createJsonResponse } from "../../../utils";
import { HttpStatus, Messages } from "../../../constants";
import { getAuthenticatedUser } from "../../auth";
import { productFilterQuerySchema } from "./product.validation";

export async function createProductController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const product = await createProductService(user, req.body);
    return res
      .status(HttpStatus.CREATED)
      .json(
        createJsonResponse(true, Messages.PRODUCT.CREATE_SUCCESS, { product })
      );
  } catch (err) {
    next(err);
  }
}

export async function listProductsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const parsedQuery = productFilterQuerySchema.parse(req.query);
    const { category_ids, match } = parsedQuery;
    const products = await listProductsService(category_ids, match);
    return res
      .status(HttpStatus.OK)
      .json(
        createJsonResponse(true, Messages.PRODUCT.FETCH_SUCCESS, { products })
      );
  } catch (err) {
    next(err);
  }
}

export async function getProductController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const product = await getProductService(req.params.id);
    return res
      .status(HttpStatus.OK)
      .json(
        createJsonResponse(true, Messages.PRODUCT.FETCH_SUCCESS, { product })
      );
  } catch (err) {
    next(err);
  }
}

export async function updateProductController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const product = await updateProductService(user, req.params.id, req.body);
    return res
      .status(HttpStatus.OK)
      .json(
        createJsonResponse(true, Messages.PRODUCT.UPDATE_SUCCESS, { product })
      );
  } catch (err) {
    next(err);
  }
}

export async function deleteProductController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    await deleteProductService(user, req.params.id);
    return res
      .status(HttpStatus.OK)
      .json(createJsonResponse(true, Messages.PRODUCT.DELETE_SUCCESS, null));
  } catch (err) {
    next(err);
  }
}
