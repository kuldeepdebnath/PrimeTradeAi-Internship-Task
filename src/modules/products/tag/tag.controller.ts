import { Request, Response, NextFunction } from "express";
import {
  createTagService,
  deleteTagService,
  getTagService,
  listTagsService,
  updateTagService,
} from "./tag.service";
import { createJsonResponse } from "../../../utils";
import { HttpStatus, Messages } from "../../../constants";
import { getAuthenticatedUser } from "../../auth";
import { tagFilterQuerySchema } from "./tag.validation";

export async function createTagController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const tag = await createTagService(user, req.body);
    return res.status(HttpStatus.CREATED).json(
      createJsonResponse(true, Messages.TAG.CREATE_SUCCESS, {
        tag,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function listTagsController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const filters = tagFilterQuerySchema.parse(req.query);
    const tags = await listTagsService(filters);
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.TAG.FETCH_SUCCESS, {
        tags,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function getTagController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const tag = await getTagService(req.params.id);
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.TAG.FETCH_SUCCESS, {
        tag,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function updateTagController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const updatedTag = await updateTagService(user, req.params.id, req.body);
    return res.status(HttpStatus.OK).json(
      createJsonResponse(true, Messages.TAG.UPDATE_SUCCESS, {
        tag: updatedTag,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function deleteTagController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    await deleteTagService(user, req.params.id);
    return res
      .status(HttpStatus.OK)
      .json(createJsonResponse(true, Messages.TAG.DELETE_SUCCESS, null));
  } catch (err) {
    next(err);
  }
}
