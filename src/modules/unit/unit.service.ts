import { findAllUnits, findUnitById } from "./unit.repository";
import { ValidationException } from "../../exceptions";
import { HttpStatus, Messages } from "../../constants";
import { UnitQueryDto } from "./unit.validation";
import { UnitDTO } from "./unit.dto";

export async function listUnitsService(query: UnitQueryDto) {
  const { type } = query;
  const units = await findAllUnits(type);
  return (units || []).map((u: any) => new UnitDTO(u));
}

export async function getUnitService(id: string) {
  const unit = await findUnitById(id);

  if (!unit) {
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.UNIT.NOT_FOUND
    );
  }

  return new UnitDTO(unit);
}
