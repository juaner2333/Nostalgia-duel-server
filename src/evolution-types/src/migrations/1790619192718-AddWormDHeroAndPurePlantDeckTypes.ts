import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * 迁移：新增 1109 赛制「异虫 (D33)」、「D-HERO (D34)」与「纯植物同调 (D35)」卡组类型
 */
export class AddWormDHeroAndPurePlantDeckTypes1790619192718 implements MigrationInterface {
	name = "AddWormDHeroAndPurePlantDeckTypes1790619192718";

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`
			UPDATE "deck_types" SET "sort_order" = 35 WHERE "format_id" = '1109' AND "code" = 'OTHERS';
			INSERT INTO "deck_types" ("format_id", "code", "name_zh", "sort_order") VALUES
				('1109', 'D33', '异虫', 32),
				('1109', 'D34', 'D-HERO', 33),
				('1109', 'D35', '纯植物同调', 34)
			ON CONFLICT ("format_id", "code") DO UPDATE SET "name_zh" = EXCLUDED.name_zh, "sort_order" = EXCLUDED.sort_order;
		`);
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`
			DELETE FROM "deck_types" WHERE "format_id" = '1109' AND "code" IN ('D33', 'D34', 'D35');
			UPDATE "deck_types" SET "sort_order" = 32 WHERE "format_id" = '1109' AND "code" = 'OTHERS';
		`);
	}
}
