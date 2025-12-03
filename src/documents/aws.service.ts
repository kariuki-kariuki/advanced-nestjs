import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { v4 as uuidV4 } from 'uuid';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

interface UploadObjectDto {
  file: Express.Multer.File;
  prefix: string;
}

@Injectable()
export class AwsService {
  private awsRegion: string;
  private bucket: string;
  private readonly s3Client: S3Client;

  constructor() {
    this.awsRegion = process.env.AWS_S3_REGION as string;
    this.bucket = process.env.AWS_BUCKET_NAME as string;
    this.s3Client = new S3Client({
      region: this.awsRegion,
    });
  }

  async uploadDocument({ file, prefix }: UploadObjectDto) {
    const key = `${prefix}/${uuidV4()}`;
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
    });
    try {
      await this.s3Client.send(command);
      return key;
    } catch (e: any) {
      console.log(e);
      throw new UnprocessableEntityException('Failed to upload images');
    }
  }
  async getSignedURL(key: string): Promise<string> {
    try {
      const command = new GetObjectCommand({ Bucket: this.bucket, Key: key });
      const res = await getSignedUrl(this.s3Client, command, {
        expiresIn: 604800,
      });
      return res;
    } catch (err) {
      console.error(err);
    }
    return '';
  }

  async deleteDocument(key: string) {
    const command = new DeleteObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });

    try {
      await this.s3Client.send(command);
    } catch (err) {
      console.log(err);
      throw new UnprocessableEntityException('Failed to delete image');
    }
    return `Successfully deleted document with key: ${key}`;
  }
}
