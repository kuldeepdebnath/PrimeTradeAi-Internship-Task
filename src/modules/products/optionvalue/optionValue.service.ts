import {
  createOptionValue,
  deleteOptionValue,
  findAllOptionValues,
  findOptionValueById,
  updateOptionValue,
} from "./optionValue.repository";

import {
  CreateOptionValueDto,
  UpdateOptionValueDto,
} from "./optionValue.validation";
import { JwtUser } from "../../auth/auth.validation";
import { ValidationException } from "../../../exceptions";
import { HttpStatus, Messages } from "../../../constants";
import { hasPermission } from "../../roles";

export async function createOptionValueService(
  user: JwtUser,
  data: CreateOptionValueDto
) {
  const allowed = await hasPermission(user.id, "option.create");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.OPTION_VALUE.NO_PERMISSION
    );
  }

  const { code, ...rest } = data;
  const normalizedCode = code.trim().toLowerCase();

  const optionValueData = {
    ...rest,
    code: normalizedCode,
  };

  return createOptionValue(optionValueData);
}

export async function listOptionValuesService() {
  return findAllOptionValues();
}

export async function getOptionValueService(id: string) {
  const optionValue = await findOptionValueById(id);
  if (!optionValue) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.OPTION_VALUE.NOT_FOUND
    );
  }
  return optionValue;
}

export async function updateOptionValueService(
  user: JwtUser,
  id: string,
  data: UpdateOptionValueDto
) {
  const allowed = await hasPermission(user.id, "option.update");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.OPTION_VALUE.NO_PERMISSION
    );
  }

  await getOptionValueService(id);
  const { code, ...rest } = data;
  const normalizedCode = code?.trim().toLowerCase();

  const optionValueData = {
    ...rest,
    code: normalizedCode,
  };
  return updateOptionValue(id, optionValueData);
}

export async function deleteOptionValueService(user: JwtUser, id: string) {
  const allowed = await hasPermission(user.id, "option.delete");
  if (!allowed) {
    throw new ValidationException(
      HttpStatus.UNAUTHORIZED,
      Messages.OPTION_VALUE.NO_PERMISSION
    );
  }

  await getOptionValueService(id);
  return deleteOptionValue(id);
}

/**
 * Helper
 */
async function findOptionValueByCodeAndValue(
  optionDefinitionId: string,
  code: string,
  value: string
) {
  const all = await findAllOptionValues();
  return all.find(
    (opt) =>
      opt.option_definition_id === optionDefinitionId &&
      opt.code === code &&
      opt.value === value
  );
}
