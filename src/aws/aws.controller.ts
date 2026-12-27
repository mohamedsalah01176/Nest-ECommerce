
import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  UploadedFiles,
  Delete,
  Body,
  Patch,
} from "@nestjs/common";

import {
  FileInterceptor,
  FilesInterceptor,
} from "@nestjs/platform-express";

import { AwsService } from "./aws.service.js";
import { uploadOptions } from "./constants/options.js";



@Controller("api/aws")
export class AwsController {
  constructor(private awsService: AwsService) {}

  @Post("upload")
  @UseInterceptors(FileInterceptor("image", uploadOptions))
  async uploadImage(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException("Image is required");
    }

    return this.awsService.uploadImage(file);
  }

  @Post("upload-multiple")
  @UseInterceptors(
    FilesInterceptor("images", 10, uploadOptions)
  )
  async uploadImages(
    @UploadedFiles() files: Express.Multer.File[]
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException("Images are required");
    }

    return this.awsService.uploadImages(files);
  }

  @Patch("update")
  @UseInterceptors(FileInterceptor("image", uploadOptions))
  async updateImage(
    @Body("oldKey") oldKey: string,
    @UploadedFile() file: Express.Multer.File
  ) {
    if (!oldKey || !file) {
      throw new BadRequestException(
        "Old key and new image are required"
      );
    }

    return this.awsService.updateImage(oldKey, file);
  }

  @Delete("delete")
  async deleteImage(@Body("key") key: string) {
    if (!key) {
      throw new BadRequestException("Image key is required");
    }

    return this.awsService.deleteImage(key);
  }
}
