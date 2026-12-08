import { MigrationInterface, QueryRunner } from 'typeorm';

export class SyncExistingEntities1796701590399 implements MigrationInterface {
    name = 'SyncExistingEntities1796701590399';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "employee" RENAME CONSTRAINT "employee_post_id_fkey" TO "FK_79ef23cc7ed9702989f4b942e0b"`);
        await queryRunner.query(`ALTER TABLE "contract" RENAME CONSTRAINT "contract_client_id_fkey" TO "FK_17598b1610ffe62285e28e8679c"`);
        await queryRunner.query(`ALTER TABLE "contract" RENAME CONSTRAINT "contract_code_id_fkey" TO "FK_f382f9496f4a282f0f10d804e79"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "contract" RENAME CONSTRAINT "FK_f382f9496f4a282f0f10d804e79" TO "contract_code_id_fkey"`);
        await queryRunner.query(`ALTER TABLE "contract" RENAME CONSTRAINT "FK_17598b1610ffe62285e28e8679c" TO "contract_client_id_fkey"`);
        await queryRunner.query(`ALTER TABLE "employee" RENAME CONSTRAINT "FK_79ef23cc7ed9702989f4b942e0b" TO "employee_post_id_fkey"`);
    }
}
