import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmAsyncConfig } from './db/datasource';
import { DocumentsModule } from './documents/documents.module';

@Module({
  imports: [TypeOrmModule.forRootAsync(typeOrmAsyncConfig), DocumentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
