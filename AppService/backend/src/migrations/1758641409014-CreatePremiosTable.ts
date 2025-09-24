import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreatePremiosTable1758641409014 implements MigrationInterface {
  name = 'CreatePremiosTable1758641409014';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Crear tabla premios
    await queryRunner.query(`
      CREATE TABLE "premios" (
        "id" SERIAL PRIMARY KEY,
        "nombre" VARCHAR(150) NOT NULL,
        "codigo" VARCHAR(50) UNIQUE,
        "descripcion" VARCHAR(500),
        "costoMeritos" INTEGER NOT NULL,
        "stockActual" INTEGER NOT NULL DEFAULT 0,
        "estado" BOOLEAN NOT NULL DEFAULT true,
        "imagenPath" VARCHAR(300),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now()
      )
    `);

    // Crear índices
    await queryRunner.query(`
      CREATE INDEX "IDX_premios_estado" ON "premios" ("estado")
    `);
    
    await queryRunner.query(`
      CREATE INDEX "IDX_premios_codigo" ON "premios" ("codigo") WHERE "codigo" IS NOT NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Eliminar índices
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_premios_codigo"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_premios_estado"`);
    
    // Eliminar tabla
    await queryRunner.query(`DROP TABLE IF EXISTS "premios" CASCADE`);
  }
}
