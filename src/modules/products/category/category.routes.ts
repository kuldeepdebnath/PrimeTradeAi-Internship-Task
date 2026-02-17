import { Router } from "express";
import {
  createCategoryController,
  deleteCategoryController,
  getCategoryController,
  listCategoriesController,
  updateCategoryController,
  getCategoryTreeController,
  getCategoriesWithProductsController,
} from "./category.controller";
import { validateSchema } from "../../../middlewares";
import {
  createCategorySchema,
  updateCategorySchema,
  categoryIdParamSchema,
  categoryTreeQuerySchema,
  productFilterQuerySchema,
} from "./category.validation";
import { authMiddleware } from "../../../middlewares";

const router = Router();

router.get("/", listCategoriesController);
router.get(
  "/tree",
  validateSchema(categoryTreeQuerySchema, "query"),
  getCategoryTreeController
);
router.get(
  "/with-products",
  validateSchema(productFilterQuerySchema, "query"),
  getCategoriesWithProductsController
);

router.get(
  "/:id",
  validateSchema(categoryIdParamSchema, "params"),
  getCategoryController
);
router.post(
  "/",
  authMiddleware,
  validateSchema(createCategorySchema),
  createCategoryController
);
router.put(
  "/:id",
  authMiddleware,
  validateSchema(categoryIdParamSchema, "params"),
  validateSchema(updateCategorySchema),
  updateCategoryController
);
router.delete(
  "/:id",
  authMiddleware,
  validateSchema(categoryIdParamSchema, "params"),
  deleteCategoryController
);

export default router;
