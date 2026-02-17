import {
  createOptionDefinition,
  deleteOptionDefinition,
  findAllOptionDefinitions,
  findOptionDefinitionById,
  updateOptionDefinition,
} from "./optionDefinition.repository";

import {
  CreateOptionDefinitionDto,
  UpdateOptionDefinitionDto,
} from "./optionDefinition.validation";
import { JwtUser } from "../../auth/auth.validation";
import { ValidationException } from "../../../exceptions";
import { HttpStatus, Messages } from "../../../constants";
import { hasPermission } from "../../roles";

export async function createOptionDefinitionService(
  user: JwtUser,
  data: CreateOptionDefinitionDto
) {
  const allowed = await hasPermission(user.id, "option.create");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.OPTION.NO_PERMISSION
    );
  }

  const existing = await findOptionDefinitionByName(data.name);
  if (existing) {
    throw new ValidationException(
      HttpStatus.BAD_REQUEST,
      Messages.OPTION.ALREADY_EXISTS
    );
  }

  return createOptionDefinition(data);
}

export async function listOptionDefinitionsService() {
  return findAllOptionDefinitions();
}

export async function getOptionDefinitionService(id: string) {
  const option = await findOptionDefinitionById(id);
  if (!option) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.OPTION.NOT_FOUND
    );
  }
  return option;
}

export async function updateOptionDefinitionService(
  user: JwtUser,
  id: string,
  data: UpdateOptionDefinitionDto
) {
  const allowed = await hasPermission(user.id, "option.update");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.OPTION.NO_PERMISSION
    );
  }

  await getOptionDefinitionService(id);
  return updateOptionDefinition(id, data);
}

export async function deleteOptionDefinitionService(user: JwtUser, id: string) {
  const allowed = await hasPermission(user.id, "option.delete");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.OPTION.NO_PERMISSION
    );
  }

  await getOptionDefinitionService(id);
  return deleteOptionDefinition(id);
}

/**
 * Helper
 */
async function findOptionDefinitionByName(name: string) {
  const all = await findAllOptionDefinitions();
  return all.find((opt) => opt.name === name);
}
