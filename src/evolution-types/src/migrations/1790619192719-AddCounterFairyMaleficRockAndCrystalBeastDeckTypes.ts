import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * 迁移：新增 1109 赛制「反击天使 (D36)」、「罪 (D37)」、「岩石核成 (D38)」与「宝玉兽 (D39)」卡组类型
 */
export class AddCounterFairyMaleficRockAndCrystalBeastDeckTypes1790619192719 implements MigrationInterface {
	name = "AddCounterFairyMaleficRockAndCrystalBeastDeckTypes1790619192719";

	public async up(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`
			UPDATE "deck_types" SET "sort_order" = 39 WHERE "format_id" = '1109' AND "code" = 'OTHERS';
			INSERT INTO "deck_types" ("format_id", "code", "name_zh", "sort_order") VALUES
				('1109', 'D36', '反击天使', 35),
				('1109', 'D37', '罪', 36),
				('1109', 'D38', '岩石核成', 37),
				('1109', 'D39', '宝玉兽', 38)
			ON CONFLICT ("format_id", "code") DO UPDATE SET "name_zh" = EXCLUDED.name_zh, "sort_order" = EXCLUDED.sort_order;
		`);
	}

	public async down(queryRunner: QueryRunner): Promise<void> {
		await queryRunner.query(`
			DELETE FROM "deck_types" WHERE "format_id" = '1109' AND "code" IN ('D36', 'D37', 'D38', 'D39');
			UPDATE "deck_types" SET "sort_order" = 35 WHERE "format_id" = '1109' AND "code" = 'OTHERS';
		`);
	}
}
