import { Request, Response, NextFunction } from "express";
import {
  createOptionDefinitionService,
  deleteOptionDefinitionService,
  getOptionDefinitionService,
  listOptionDefinitionsService,
  updateOptionDefinitionService,
} from "./optionDefinition.service";
import { createJsonResponse } from "../../../utils";
import { HttpStatus, Messages } from "../../../constants";
import { getAuthenticatedUser } from "../../auth";

export async function createOptionDefinitionController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const option = await createOptionDefinitionService(user, req.body);
    return res.status(HttpStatus.CREATED).json(
      createJsonResponse(true, Messages.OPTION.CREATE_SUCCESS, {
        option,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function listOptionDefinitionsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const options = await listOptionDefinitionsService();
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.OPTION.FETCH_SUCCESS, {
        options,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function getOptionDefinitionController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const option = await getOptionDefinitionService(req.params.id);
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.OPTION.FETCH_SUCCESS, {
        option,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function updateOptionDefinitionController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const option = await updateOptionDefinitionService(
      user,
      req.params.id,
      req.body
    );
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.OPTION.UPDATE_SUCCESS, {
        option,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function deleteOptionDefinitionController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    await deleteOptionDefinitionService(user, req.params.id);
    return res
      .status(HttpStatus.OK)
      .json(createJsonResponse(true, Messages.OPTION.DELETE_SUCCESS, null));
  } catch (err) {
    next(err);
  }
}
