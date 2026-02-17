import { Router } from "express";
import { listMetaSchemasController, getMetaSchemaController } from "./metaschema.controller";
import { validateSchema } from "../../../middlewares";
import { metaSchemaIdParamSchema } from "./metaschema.validation";

const router = Router();

router.get("/", listMetaSchemasController);
router.get("/:id", validateSchema(metaSchemaIdParamSchema, "params"), getMetaSchemaController);

export default router;
