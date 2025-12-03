import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('documents')
export class Document {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: false })
  documentKey: string;

  @Column({ nullable: true })
  fileName: string;

  @Column({ nullable: false })
  fileExtension: string;

  signedUrl: string;
}
