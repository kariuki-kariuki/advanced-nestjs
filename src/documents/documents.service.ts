import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Document } from './entities/document.entity';
import { AwsService } from './aws.service';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(Document)
    private documentRepo: Repository<Document>,
    private awsService: AwsService,
  ) {}
  async create(file: Express.Multer.File) {
    const document = new Document();
    document.fileName = file.originalname;
    document.fileExtension = file.mimetype;
    document.documentKey = await this.awsService.uploadDocument({
      file,
      prefix: 'general',
    });
    const savedDoc = await this.documentRepo.save(document);
    savedDoc.signedUrl = await this.awsService.getSignedURL(
      savedDoc.documentKey,
    );
    return savedDoc;
  }

  async findAll() {
    let documents = await this.documentRepo.find();
    documents = await Promise.all(
      documents.map(async (document) => {
        document.signedUrl = await this.awsService.getSignedURL(
          document.documentKey,
        );
        return document;
      }),
    );

    return documents;
  }

  findOne(id: number) {
    return `This action returns a #${id} document`;
  }

  update(id: string) {
    return `This action updates a #${id} document`;
  }

  remove(id: number) {
    return `This action removes a #${id} document`;
  }
}
