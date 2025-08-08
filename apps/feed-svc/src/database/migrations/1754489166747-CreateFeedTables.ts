import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateFeedTables1754489166747 implements MigrationInterface {
    name = 'CreateFeedTables1754489166747'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "feed_items" ("id" SERIAL NOT NULL, "public_id" uuid NOT NULL, "internal_id" uuid NOT NULL, "tweet_id" uuid NOT NULL, "owner_id" uuid NOT NULL, "tweet_content" character varying(280) NOT NULL, "author_id" uuid NOT NULL, "author_username" character varying NOT NULL, "tweet_created_at" TIMESTAMP WITH TIME ZONE NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_9a33f003d604fbe4060d75c7be2" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_0b22e556fda033ee1cdaefc822" ON "feed_items" ("public_id") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_5dcfd90766e4bbd9fe8f513316" ON "feed_items" ("internal_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_1b135d90811f6cb68ce12e0220" ON "feed_items" ("owner_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_ac51dd1a121341dabcab6ea910" ON "feed_items" ("tweet_created_at") `);
        await queryRunner.query(`CREATE TABLE "followers" ("id" SERIAL NOT NULL, "internal_id" uuid NOT NULL, "user_id" uuid NOT NULL, "follower_id" uuid NOT NULL, "followed_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_774bb78c0da1e2c61d39701dab8" PRIMARY KEY ("id", "user_id", "follower_id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_be97048cbb96a40e94ca0c99ff" ON "followers" ("internal_id") `);
        await queryRunner.query(`CREATE TABLE "outbox_events" ("id" SERIAL NOT NULL, "event_id" uuid NOT NULL, "event_type" character varying(255) NOT NULL, "aggregate_id" uuid NOT NULL, "aggregate_type" character varying(255) NOT NULL, "payload" jsonb NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "published_at" TIMESTAMP, CONSTRAINT "PK_6689a16c00d09b8089f6237f1d2" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "outbox_events"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_be97048cbb96a40e94ca0c99ff"`);
        await queryRunner.query(`DROP TABLE "followers"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_ac51dd1a121341dabcab6ea910"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_1b135d90811f6cb68ce12e0220"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_5dcfd90766e4bbd9fe8f513316"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_0b22e556fda033ee1cdaefc822"`);
        await queryRunner.query(`DROP TABLE "feed_items"`);
    }

}
