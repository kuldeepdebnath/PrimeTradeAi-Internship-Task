import { Router } from "express";
import {
  listUnitsController,
  getUnitController,
} from "./unit.controller";
import { validateSchema } from "../../middlewares";
import { unitIdParamSchema, unitQuerySchema } from "./unit.validation";

const router = Router();

router.get("/", validateSchema(unitQuerySchema, "query"), listUnitsController);

router.get(
  "/:id",
  validateSchema(unitIdParamSchema, "params"),
  getUnitController
);

export default router;
