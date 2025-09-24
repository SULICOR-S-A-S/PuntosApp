import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreatePremioStockMovimientosTable1758641409015 implements MigrationInterface {
  name = 'CreatePremioStockMovimientosTable1758641409015';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // 1. Crear el tipo enum si no existe
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'premio_stock_movimientos_tipo_enum') THEN
          CREATE TYPE "public"."premio_stock_movimientos_tipo_enum" AS ENUM (
            'INICIAL', 'AJUSTE_POSITIVO', 'AJUSTE_NEGATIVO', 'ENTRADA_COMPRA', 
            'BAJA_DANO', 'RESERVA', 'LIBERACION', 'CONSUMO_CANJE'
          );
        END IF;
      END
      $$;
    `);

    // 2. Crear la tabla de movimientos
    await queryRunner.query(`
      CREATE TABLE "premio_stock_movimientos" (
        "id" SERIAL PRIMARY KEY,
        "premioId" INTEGER NOT NULL,
        "tipo" "public"."premio_stock_movimientos_tipo_enum" NOT NULL,
        "cantidad" INTEGER NOT NULL,
        "motivo" VARCHAR(300) NOT NULL,
        "usuarioId" INTEGER,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "FK_mov_premio" 
          FOREIGN KEY ("premioId") 
          REFERENCES "premios"("id") 
          ON DELETE CASCADE,
        CONSTRAINT "FK_mov_usuario" 
          FOREIGN KEY ("usuarioId") 
          REFERENCES "users"("id") 
          ON DELETE SET NULL
      )
    `);

    // 3. Crear índices
    await queryRunner.query(`
      CREATE INDEX "IDX_mov_premio_createdAt" 
      ON "premio_stock_movimientos" ("premioId", "createdAt" DESC)
    `);
    
    await queryRunner.query(`
      CREATE INDEX "IDX_mov_tipo_createdAt" 
      ON "premio_stock_movimientos" ("tipo", "createdAt" DESC)
    `);
    
    await queryRunner.query(`
      CREATE INDEX "IDX_mov_usuario" 
      ON "premio_stock_movimientos" ("usuarioId") 
      WHERE "usuarioId" IS NOT NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Eliminar índices
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_mov_usuario"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_mov_tipo_createdAt"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_mov_premio_createdAt"`);
    
    // Eliminar tabla
    await queryRunner.query(`DROP TABLE IF EXISTS "premio_stock_movimientos" CASCADE`);
    
    // Eliminar tipo enum
    await queryRunner.query(`
      DROP TYPE IF EXISTS "public"."premio_stock_movimientos_tipo_enum"
    `);
  }
}
