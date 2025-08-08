import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTweetTables1754489156602 implements MigrationInterface {
    name = 'CreateTweetTables1754489156602'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tweets" ("id" SERIAL NOT NULL, "public_id" uuid NOT NULL, "internal_id" uuid NOT NULL, "content" character varying(280) NOT NULL, "user_id" uuid NOT NULL, "user_username" character varying NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_19d841599ad812c558807aec76c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_8ca5fc0905df62a731a055a95e" ON "tweets" ("public_id") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_a39049e3cdd87f359be5928f1b" ON "tweets" ("internal_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_0a23c50228c2db732e3214682b" ON "tweets" ("user_id") `);
        await queryRunner.query(`CREATE TABLE "outbox_events" ("id" SERIAL NOT NULL, "event_id" uuid NOT NULL, "event_type" character varying(255) NOT NULL, "aggregate_id" uuid NOT NULL, "aggregate_type" character varying(255) NOT NULL, "payload" jsonb NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "published_at" TIMESTAMP, CONSTRAINT "PK_6689a16c00d09b8089f6237f1d2" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "outbox_events"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_0a23c50228c2db732e3214682b"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a39049e3cdd87f359be5928f1b"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_8ca5fc0905df62a731a055a95e"`);
        await queryRunner.query(`DROP TABLE "tweets"`);
    }

}
