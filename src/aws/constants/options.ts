import { BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { memoryStorage } from "multer";

export const uploadOptions = {
  storage: memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req:Request, file:any, callback:any) => {
    if (!file.mimetype.startsWith("image/")) {
      return callback(
        new BadRequestException("Only images are allowed"),
        false
      );
    }

    callback(null, true);
  },
};