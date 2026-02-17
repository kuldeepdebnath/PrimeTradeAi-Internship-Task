import { Request, Response, NextFunction } from "express";
import { listMetaSchemasService, getMetaSchemaService } from "./metaschema.service";
import { createJsonResponse } from "../../../utils";
import { HttpStatus, Messages } from "../../../constants";
import { metaSchemaIdParamSchema } from "./metaschema.validation";

export async function listMetaSchemasController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const schemas = await listMetaSchemasService();
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.GENERAL.FETCH_SUCCESS, { schemas })
    );
  } catch (err) {
    next(err);
  }
}

export async function getMetaSchemaController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = metaSchemaIdParamSchema.parse(req.params);
    const schema = await getMetaSchemaService(id);
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.GENERAL.FETCH_SUCCESS, { schema })
    );
  } catch (err) {
    next(err);
  }
}
