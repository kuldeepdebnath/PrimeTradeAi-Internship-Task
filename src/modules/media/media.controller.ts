import { Request, Response, NextFunction } from "express";
import {
  uploadMediaService,
  uploadMultipleMediaService,
  getAllMediaService,
  getMediaByIdService,
  deleteMediaService,
} from "./media.service";
import { getAuthenticatedUser } from "../auth";
import { createJsonResponse } from "../../utils";
import { HttpStatus, Messages } from "../../constants";

export async function uploadMediaController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const file = req.file!;
    const media = await uploadMediaService(user, file);

    return res.status(HttpStatus.CREATED).json(
      createJsonResponse(true, Messages.MEDIA.UPLOAD_SUCCESS, {
        media,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function uploadMultipleMediaController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = getAuthenticatedUser(req);
    const files = req.files as Express.Multer.File[];
    const media = await uploadMultipleMediaService(user, files);

    return res.status(HttpStatus.CREATED).json(
      createJsonResponse(true, Messages.MEDIA.UPLOAD_SUCCESS, {
        media,
      })
    );
  } catch (err) {
    next(err);
  }
}

export async function getAllMediaController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const mediaList = await getAllMediaService();
    return res
      .status(HttpStatus.OK)
      .json(
        createJsonResponse(true, Messages.MEDIA.FETCH_SUCCESS, { mediaList })
      );
  } catch (err) {
    next(err);
  }
}

export async function getMediaByIdController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;
    const media = await getMediaByIdService(id);
    return res
      .status(HttpStatus.OK)
      .json(createJsonResponse(true, Messages.MEDIA.FETCH_SUCCESS, { media }));
  } catch (err) {
    next(err);
  }
}

export async function deleteMediaController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;
    await deleteMediaService(id);
    return res
      .status(HttpStatus.OK)
      .json(createJsonResponse(true, Messages.MEDIA.DELETE_SUCCESS, null));
  } catch (err) {
    next(err);
  }
}
