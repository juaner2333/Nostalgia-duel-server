import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * 迁移：新增 1109 赛制「星圣 (D31)」与「Meta Beat (D32)」卡组类型
 */
export class AddConstellarAndMetaBeatDeckTypes1790619192717 implements MigrationInterface {
	name = "AddConstellarAndMetaBeatDeckTypes1790619192717";

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`
			UPDATE "deck_types" SET "sort_order" = 32 WHERE "format_id" = '1109' AND "code" = 'OTHERS';
			INSERT INTO "deck_types" ("format_id", "code", "name_zh", "sort_order") VALUES
				('1109', 'D31', '星圣', 30),
				('1109', 'D32', 'Meta Beat', 31)
			ON CONFLICT ("format_id", "code") DO UPDATE SET "name_zh" = EXCLUDED.name_zh, "sort_order" = EXCLUDED.sort_order;
		`);
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`
			DELETE FROM "deck_types" WHERE "format_id" = '1109' AND "code" IN ('D31', 'D32');
			UPDATE "deck_types" SET "sort_order" = 30 WHERE "format_id" = '1109' AND "code" = 'OTHERS';
		`);
	}
}
