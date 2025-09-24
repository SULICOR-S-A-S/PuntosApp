import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, Index } from 'typeorm';
import { Premio } from './premio.entity';
import { User } from '../users/user.entity';

export enum TipoMovimientoStock {
  INICIAL = 'INICIAL',
  AJUSTE_POSITIVO = 'AJUSTE_POSITIVO',
  AJUSTE_NEGATIVO = 'AJUSTE_NEGATIVO',
  ENTRADA_COMPRA = 'ENTRADA_COMPRA',
  BAJA_DANO = 'BAJA_DANO',
  RESERVA = 'RESERVA',
  LIBERACION = 'LIBERACION',
  CONSUMO_CANJE = 'CONSUMO_CANJE',
}

@Entity({ name: 'premio_stock_movimientos' })
export class PremioStockMovimiento {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Premio, (premio) => premio.movimientos, { onDelete: 'CASCADE', nullable: false })
  @Index()
  premio: Premio;

  @Column({ type: 'enum', enum: TipoMovimientoStock })
  @Index()
  tipo: TipoMovimientoStock;

  @Column({ type: 'int' })
  cantidad: number; // positivo entradas, negativo salidas

  @Column({ type: 'varchar', length: 300 })
  motivo: string;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  usuario: User | null;

  @CreateDateColumn()
  @Index()
  createdAt: Date;
}
