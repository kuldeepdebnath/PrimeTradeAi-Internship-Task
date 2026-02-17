import { Router } from "express";
import {
  createProductController,
  deleteProductController,
  getProductController,
  listProductsController,
  updateProductController,
} from "./product.controller";
import { validateSchema, authMiddleware } from "../../../middlewares";
import {
  createProductSchema,
  updateProductSchema,
  productIdParamSchema,
  productFilterQuerySchema
} from "./product.validation";

const router = Router();

router.get(
  "/",
  validateSchema(productFilterQuerySchema, "query"),
  listProductsController
);

router.get(
  "/:id",
  validateSchema(productIdParamSchema, "params"),
  getProductController
);

router.post(
  "/",
  authMiddleware,
  validateSchema(createProductSchema),
  createProductController
);

router.put(
  "/:id",
  authMiddleware,
  validateSchema(productIdParamSchema, "params"),
  validateSchema(updateProductSchema),
  updateProductController
);

router.delete(
  "/:id",
  authMiddleware,
  validateSchema(productIdParamSchema, "params"),
  deleteProductController
);

export default router;
