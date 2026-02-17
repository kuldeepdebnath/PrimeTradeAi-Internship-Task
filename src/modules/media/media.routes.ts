import { Router } from "express";
import multer from "multer";
import { authMiddleware } from "../../middlewares";
import {
  uploadMediaController,
  uploadMultipleMediaController,
  getAllMediaController,
  getMediaByIdController,
  deleteMediaController,
} from "./media.controller";
import { config } from "../../config/env";

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: config.MAX_FILE_SIZE_MB * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/svg+xml",
      "image/webp",
    ];

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true); // Accept file
    } else {
      cb(
        new Error(
          "Unsupported file type. Only JPEG, JPG, PNG, SVG, and WebP are allowed."
        )
      );
    }
  },
});

const router = Router();

router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  uploadMediaController
);
router.post(
  "/uploads",
  authMiddleware,
  upload.array("files", 10),
  uploadMultipleMediaController
);

// Public GET routes
router.get("/", getAllMediaController);
router.get("/:id", getMediaByIdController);

// Protected DELETE route
router.delete("/:id", authMiddleware, deleteMediaController);

export default router;
