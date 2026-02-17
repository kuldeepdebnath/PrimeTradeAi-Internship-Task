import { Request, Response, NextFunction } from "express";
import { listUnitsService, getUnitService } from "./unit.service";
import { createJsonResponse } from "../../utils";
import { HttpStatus, Messages } from "../../constants";

export async function listUnitsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const units = await listUnitsService(req.query);
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.UNIT.FETCH_SUCCESS, {
        units,
      })
    );
  } catch (err: any) {
    next(err);
  }
}


export async function getUnitController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const unit = await getUnitService(req.params.id);
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.UNIT.FETCH_SUCCESS, {
        unit,
      })
    );
  } catch (err: any) {
    next(err);
  }
}
