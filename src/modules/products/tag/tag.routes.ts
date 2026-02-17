import { Router } from "express";
import {
  createTagController,
  deleteTagController,
  getTagController,
  listTagsController,
  updateTagController,
} from "./tag.controller";
import { validateSchema, authMiddleware } from "../../../middlewares";
import {
  createTagSchema,
  updateTagSchema,
  tagIdParamSchema,
} from "./tag.validation";

const router = Router();

router.get("/", listTagsController);
router.get("/:id", validateSchema(tagIdParamSchema, "params"), getTagController);
router.post("/", authMiddleware, validateSchema(createTagSchema), createTagController);
router.put(
  "/:id",
  authMiddleware,
  validateSchema(tagIdParamSchema, "params"),
  validateSchema(updateTagSchema),
  updateTagController
);
router.delete(
  "/:id",
  authMiddleware,
  validateSchema(tagIdParamSchema, "params"),
  deleteTagController
);

export default router;
