import { Router } from "express";
import {
  createOptionValueController,
  deleteOptionValueController,
  getOptionValueController,
  listOptionValuesController,
  updateOptionValueController,
} from "./optionValue.controller";
import { validateSchema, authMiddleware } from "../../../middlewares";
import {
  createOptionValueSchema,
  updateOptionValueSchema,
  optionValueIdParamSchema,
} from "./optionValue.validation";

const router = Router();

router.get("/", listOptionValuesController);

router.get(
  "/:id",
  validateSchema(optionValueIdParamSchema, "params"),
  getOptionValueController
);

router.post(
  "/",
  authMiddleware,
  validateSchema(createOptionValueSchema),
  createOptionValueController
);

router.put(
  "/:id",
  authMiddleware,
  validateSchema(optionValueIdParamSchema, "params"),
  validateSchema(updateOptionValueSchema),
  updateOptionValueController
);

router.delete(
  "/:id",
  authMiddleware,
  validateSchema(optionValueIdParamSchema, "params"),
  deleteOptionValueController
);

export default router;
