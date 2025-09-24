import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { PremioStockMovimiento } from './premio-stock-movimiento.entity';

@Entity({ name: 'premios' })
export class Premio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 50, nullable: true, unique: true })
  codigo?: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  descripcion?: string | null;

  @Column({ type: 'int' })
  costoMeritos: number;

  @Column({ type: 'int', default: 0 })
  stockActual: number;

  @Column({ type: 'boolean', default: true })
  estado: boolean;

  @Column({ type: 'varchar', length: 300, nullable: true })
  imagenPath?: string | null; // ruta local en el servidor (uploads/premios/<file>)

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => PremioStockMovimiento, (mov) => mov.premio)
  movimientos: PremioStockMovimiento[];
}
