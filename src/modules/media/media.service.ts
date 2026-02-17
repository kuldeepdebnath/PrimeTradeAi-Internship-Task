import sharp from "sharp";
import { mediaConfig } from "./media.config";
import { StorageFactory } from "./storage/storage.factory";
import {
  createMediaRecord,
  createMediaVariantRecord,
  findMediaById,
  listAllMedia,
  deleteMedia,
} from "./media.repository";
import type { JwtUser } from "../auth/auth.validation";
import { MediaVariantType } from "../../../generated/prisma";
import { sanitizeFileName } from "../../utils";
import { ValidationException } from "../../exceptions";
import { HttpStatus, Messages } from "../../constants";

const IStorageProvider = StorageFactory.getProvider();

export async function uploadMediaService(
  user: JwtUser,
  file: Express.Multer.File
) {
  const { originalname, buffer, mimetype, size } = file;

  const safeFileName = sanitizeFileName(originalname);

  const metadata = await sharp(buffer).metadata();
  const width = metadata.width ?? null;
  const height = metadata.height ?? null;

  // 1️⃣ Upload original file
  const basePath = `original/${Date.now()}_${safeFileName}`;
  const uploaded = await IStorageProvider.upload(basePath, buffer, mimetype);

  // 2️⃣ Save main media record
  const media = await createMediaRecord({
    file_name: safeFileName,
    url: uploaded.url,
    mime_type: mimetype,
    width,
    height,
    size_bytes: BigInt(size),
    metadata: {},
  });

  // 3️⃣ Generate & store variants
  await generateAndStoreVariants(media.id, buffer, mimetype, safeFileName);

  return media;
}

export async function uploadMultipleMediaService(
  user: JwtUser,
  files: Express.Multer.File[]
) {
  const results = [];
  for (const file of files) {
    const uploaded = await uploadMediaService(user, file);
    results.push(uploaded);
  }
  return results;
}

async function generateAndStoreVariants(
  mediaId: string,
  buffer: Buffer,
  mimeType: string,
  originalName: string
) {
  const storage = IStorageProvider;

  for (const [groupKey, group] of Object.entries(mediaConfig.groups)) {
    for (const [variantKey, variant] of Object.entries(group.variants)) {
      const resizedBuffer = await sharp(buffer)
        .resize(variant.width, variant.height, { fit: variant.fit })
        .toBuffer();

      const filePath = `${groupKey}/${variantKey}/${Date.now()}_${originalName}`;
      const uploadResult = await storage.upload(
        filePath,
        resizedBuffer,
        mimeType
      );

      /* WEBP Code for future use
        const uploadResult = await storage.upload(
          filePath.replace(/\.[^.]+$/, ".webp"), // change file extension
          resizedBuffer,
          "image/webp"
        );
      */

      await createMediaVariantRecord({
        media_id: mediaId,
        variant_key: groupKey as MediaVariantType,
        url: uploadResult.url,
        width: variant.width,
        height: variant.height,
        size_bytes: BigInt(resizedBuffer.byteLength),
        metadata: {
          aspect_ratio: group.aspectRatio,
          fit: variant.fit,
          resolution: variantKey,
        },
      });
    }
  }
}

export async function getAllMediaService() {
  return await listAllMedia();
}

export async function getMediaByIdService(id: string) {
  const media = await findMediaById(id);
  if (!media)
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.MEDIA.NOT_FOUND
    );
  return media;
}

export async function deleteMediaService(id: string) {
  const media = await findMediaById(id);
  if (!media)
    throw new ValidationException(
      HttpStatus.NOT_FOUND,
      Messages.MEDIA.NOT_FOUND
    );

  return await deleteMedia(id);
}
