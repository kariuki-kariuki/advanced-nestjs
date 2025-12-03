import { MigrationInterface, QueryRunner } from "typeorm";

export class Documents1764768163966 implements MigrationInterface {
    name = 'Documents1764768163966'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "documents" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "documentKey" character varying NOT NULL, "fileName" character varying, "fileExtension" character varying NOT NULL, CONSTRAINT "PK_ac51aa5181ee2036f5ca482857c" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "documents"`);
    }

}
