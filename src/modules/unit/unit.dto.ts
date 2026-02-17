import { convertDecimal } from "../../utils";

/**
 * ========== UNIT DTO ==========
 */
export class UnitDTO {
  id: string;
  type: string;
  code: string;
  name: string;
  base_code: string;
  conversion_factor: number;

  constructor(unit: any) {
    this.id = unit.id;
    this.type = unit.type;
    this.code = unit.code;
    this.name = unit.name;
    this.base_code = unit.base_code;
    this.conversion_factor = convertDecimal(unit.conversion_factor) ?? null;
  }
}