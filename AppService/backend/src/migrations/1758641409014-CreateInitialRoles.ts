import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateInitialRoles1758641409014 implements MigrationInterface {
  name = 'CreateInitialRoles1758641409014';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Insertar roles iniciales del sistema
    await queryRunner.query(`
      INSERT INTO "roles" ("nombre", "permiteAsignar") VALUES 
      ('ADMIN', true),
      ('SUBADMIN', true),
      ('JEFE', true),
      ('EMPLEADO', false)
      ON CONFLICT ("nombre") DO NOTHING
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Eliminar los roles insertados
    await queryRunner.query(`
      DELETE FROM "roles" 
      WHERE "nombre" IN ('ADMIN', 'SUBADMIN', 'JEFE', 'EMPLEADO')
    `);
  }
}
