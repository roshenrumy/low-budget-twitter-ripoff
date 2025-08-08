import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUserTables1754489122840 implements MigrationInterface {
    name = 'CreateUserTables1754489122840'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "followers" ("id" SERIAL NOT NULL, "internal_id" uuid NOT NULL, "follower_id" integer NOT NULL, "followee_id" integer NOT NULL, "followed_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_dc2048123cbe456fd32bbb250f1" UNIQUE ("follower_id", "followee_id"), CONSTRAINT "CHK_dbd906bce79b960bcf945cf76d" CHECK ("follower_id" <> "followee_id"), CONSTRAINT "PK_c90cfc5b18edd29bd15ba95c1a4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_be97048cbb96a40e94ca0c99ff" ON "followers" ("internal_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_e11d02e2a1197cfb61759da5a8" ON "followers" ("follower_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_95718c00f83a7f7fa68f01d7ad" ON "followers" ("followee_id") `);
        await queryRunner.query(`CREATE TABLE "users" ("id" SERIAL NOT NULL, "public_id" uuid NOT NULL, "internal_id" uuid NOT NULL, "username" character varying(50) NOT NULL, "email" character varying(255) NOT NULL, "password_hash" character varying(255) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_848b8b23bf0748243d4e1e76ae" ON "users" ("public_id") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_3e19dae4e05efa137eb87a48b4" ON "users" ("internal_id") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_fe0bb3f6520ee0469504521e71" ON "users" ("username") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_97672ac88f789774dd47f7c8be" ON "users" ("email") `);
        await queryRunner.query(`CREATE TABLE "sessions" ("id" SERIAL NOT NULL, "public_id" uuid NOT NULL, "internal_id" uuid NOT NULL, "user_id" integer NOT NULL, "refresh_token_hash" character varying(255) NOT NULL, "expires_at" TIMESTAMP WITH TIME ZONE NOT NULL, "revoked_at" TIMESTAMP WITH TIME ZONE, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_3238ef96f18b355b671619111bc" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_fa1e4e6107534d590110a4a971" ON "sessions" ("public_id") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_9a3d3333279467299eb1aa4842" ON "sessions" ("internal_id") `);
        await queryRunner.query(`CREATE TABLE "outbox_events" ("id" SERIAL NOT NULL, "event_id" uuid NOT NULL, "event_type" character varying(255) NOT NULL, "aggregate_id" uuid NOT NULL, "aggregate_type" character varying(255) NOT NULL, "payload" jsonb NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "published_at" TIMESTAMP, CONSTRAINT "PK_6689a16c00d09b8089f6237f1d2" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "followers" ADD CONSTRAINT "FK_e11d02e2a1197cfb61759da5a87" FOREIGN KEY ("follower_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "followers" ADD CONSTRAINT "FK_95718c00f83a7f7fa68f01d7ad6" FOREIGN KEY ("followee_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "followers" DROP CONSTRAINT "FK_95718c00f83a7f7fa68f01d7ad6"`);
        await queryRunner.query(`ALTER TABLE "followers" DROP CONSTRAINT "FK_e11d02e2a1197cfb61759da5a87"`);
        await queryRunner.query(`DROP TABLE "outbox_events"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_9a3d3333279467299eb1aa4842"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_fa1e4e6107534d590110a4a971"`);
        await queryRunner.query(`DROP TABLE "sessions"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_97672ac88f789774dd47f7c8be"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_fe0bb3f6520ee0469504521e71"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_3e19dae4e05efa137eb87a48b4"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_848b8b23bf0748243d4e1e76ae"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_95718c00f83a7f7fa68f01d7ad"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_e11d02e2a1197cfb61759da5a8"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_be97048cbb96a40e94ca0c99ff"`);
        await queryRunner.query(`DROP TABLE "followers"`);
    }

}
