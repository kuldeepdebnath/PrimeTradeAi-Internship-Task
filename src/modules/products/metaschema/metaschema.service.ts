import { findAllMetaSchemas, findMetaSchemaById } from "./metaschema.repository";
import { ValidationException } from "../../../exceptions";
import { HttpStatus, Messages } from "../../../constants";

export async function listMetaSchemasService() {
  return findAllMetaSchemas();
}

export async function getMetaSchemaService(id: string) {
  const schema = await findMetaSchemaById(id);
  if (!schema) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.GENERAL.DATA_NOT_FOUND
    );
  }
  return schema;
}
