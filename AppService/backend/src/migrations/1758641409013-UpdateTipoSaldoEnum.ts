import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateTipoSaldoEnum1758641409013 implements MigrationInterface {
  name = 'UpdateTipoSaldoEnum1758641409013';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Paso 1: Actualizar los valores existentes en la tabla
    await queryRunner.query(`
      UPDATE "transacciones" 
      SET "tipoSaldo" = 'ASIGNAR' 
      WHERE "tipoSaldo" = 'ASIGNACION'
    `);

    // Paso 2: Crear el nuevo enum con los valores actualizados
    await queryRunner.query(`
      CREATE TYPE "public"."transacciones_tiposaldo_enum_new" AS ENUM('ASIGNAR', 'MERITO')
    `);

    // Paso 3: Actualizar la columna para usar el nuevo enum
    await queryRunner.query(`
      ALTER TABLE "transacciones" 
      ALTER COLUMN "tipoSaldo" TYPE "public"."transacciones_tiposaldo_enum_new" 
      USING "tipoSaldo"::"text"::"public"."transacciones_tiposaldo_enum_new"
    `);

    // Paso 4: Eliminar el enum anterior
    await queryRunner.query(`
      DROP TYPE "public"."transacciones_tiposaldo_enum"
    `);

    // Paso 5: Renombrar el nuevo enum
    await queryRunner.query(`
      ALTER TYPE "public"."transacciones_tiposaldo_enum_new" 
      RENAME TO "transacciones_tiposaldo_enum"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Revertir los cambios
    await queryRunner.query(`
      CREATE TYPE "public"."transacciones_tiposaldo_enum_old" AS ENUM('ASIGNACION', 'MERITO')
    `);

    await queryRunner.query(`
      ALTER TABLE "transacciones" 
      ALTER COLUMN "tipoSaldo" TYPE "public"."transacciones_tiposaldo_enum_old" 
      USING "tipoSaldo"::"text"::"public"."transacciones_tiposaldo_enum_old"
    `);

    await queryRunner.query(`
      UPDATE "transacciones" 
      SET "tipoSaldo" = 'ASIGNACION' 
      WHERE "tipoSaldo" = 'ASIGNAR'
    `);

    await queryRunner.query(`
      DROP TYPE "public"."transacciones_tiposaldo_enum"
    `);

    await queryRunner.query(`
      ALTER TYPE "public"."transacciones_tiposaldo_enum_old" 
      RENAME TO "transacciones_tiposaldo_enum"
    `);
  }
}
