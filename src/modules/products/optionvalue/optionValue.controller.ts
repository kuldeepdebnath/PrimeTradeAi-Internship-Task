import { Request, Response, NextFunction } from "express";
import {
  createOptionValueService,
  deleteOptionValueService,
  getOptionValueService,
  listOptionValuesService,
  updateOptionValueService,
} from "./optionValue.service";
import { createJsonResponse } from "../../../utils";
import { HttpStatus, Messages } from "../../../constants";
import { getAuthenticatedUser } from "../../auth";

export async function createOptionValueController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const optionValue = await createOptionValueService(user, req.body);
    return res.status(HttpStatus.CREATED).json(
      createJsonResponse(true, Messages.OPTION_VALUE.CREATE_SUCCESS, {
        optionValue,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function listOptionValuesController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const optionValues = await listOptionValuesService();
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.OPTION_VALUE.FETCH_SUCCESS, {
        optionValues,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function getOptionValueController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const optionValue = await getOptionValueService(req.params.id);
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.OPTION_VALUE.FETCH_SUCCESS, {
        optionValue,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function updateOptionValueController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const optionValue = await updateOptionValueService(
      user,
      req.params.id,
      req.body
    );
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.OPTION_VALUE.UPDATE_SUCCESS, {
        optionValue,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function deleteOptionValueController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    await deleteOptionValueService(user, req.params.id);
    return res
      .status(HttpStatus.OK)
      .json(createJsonResponse(true, Messages.OPTION_VALUE.DELETE_SUCCESS, null));
  } catch (err) {
    next(err);
  }
}
