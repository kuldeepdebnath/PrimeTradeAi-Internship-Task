import { Router } from "express";
import {
  createOptionDefinitionController,
  deleteOptionDefinitionController,
  getOptionDefinitionController,
  listOptionDefinitionsController,
  updateOptionDefinitionController,
} from "./optionDefinition.controller";
import { validateSchema, authMiddleware } from "../../../middlewares";
import {
  createOptionDefinitionSchema,
  updateOptionDefinitionSchema,
  optionDefinitionIdParamSchema,
} from "./optionDefinition.validation";

const router = Router();

router.get("/", listOptionDefinitionsController);
router.get(
  "/:id",
  validateSchema(optionDefinitionIdParamSchema, "params"),
  getOptionDefinitionController
);
router.post(
  "/",
  authMiddleware,
  validateSchema(createOptionDefinitionSchema),
  createOptionDefinitionController
);
router.put(
  "/:id",
  authMiddleware,
  validateSchema(optionDefinitionIdParamSchema, "params"),
  validateSchema(updateOptionDefinitionSchema),
  updateOptionDefinitionController
);
router.delete(
  "/:id",
  authMiddleware,
  validateSchema(optionDefinitionIdParamSchema, "params"),
  deleteOptionDefinitionController
);

export default router;
