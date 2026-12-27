
import { Injectable } from "@nestjs/common";
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { ConfigService } from "@nestjs/config";
import { randomUUID } from "crypto";
import { extname } from "path";

@Injectable()
export class AwsService {
  private s3: S3Client;
  private bucketName: string;
  private region: string;
  private cloudFrontDomain:string

  constructor(private configService: ConfigService) {
    this.region = this.configService.getOrThrow<string>(
      "AWS_REGION"
    );

    this.cloudFrontDomain=this.configService.getOrThrow<string>(
        "PUBLICE_URL_AWS"   
    )

    this.bucketName = this.configService.getOrThrow<string>(
      "AWS_S3_BUCKET_NAME"
    );

    this.s3 = new S3Client({
        region: this.region,
    });

}

async uploadImage(file: Express.Multer.File) {
    const fileExtension = extname(file.originalname);

    const key = `images/${randomUUID()}${fileExtension}`;

    await this.s3.send(
      new PutObjectCommand({
        Bucket: this.bucketName,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
      })
    );


    const imageUrl = `https://${this.cloudFrontDomain}/${key}`;

        return {
        key,
        imageUrl,
        };
    }


    async uploadImages(files: Express.Multer.File[]) {
        return Promise.all(
        files.map((file) => this.uploadImage(file))
        );
    }


    async updateImage(
        oldKey: string,
        newFile: Express.Multer.File
    ) {
        // Upload new image first
        const newImage = await this.uploadImage(newFile);

        // Delete old image after successful upload
        await this.deleteImage(oldKey);

        return newImage;
    }

    async deleteImage(key: string) {
        await this.s3.send(
        new DeleteObjectCommand({
            Bucket: this.bucketName,
            Key: key,
        })
        );

        return {
        message: "Image deleted successfully",
        key,
        };
    }

}
