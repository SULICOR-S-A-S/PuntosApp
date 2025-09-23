import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

export enum TipoSaldo {
  ASIGNACION = 'ASIGNACION', // Valor temporal para compatibilidad
  ASIGNAR = 'ASIGNAR',
  MERITO = 'MERITO',
}

export enum EstadoTransaccion {
  COMPLETADA = 'COMPLETADA',
  ANULADA = 'ANULADA',
}

@Entity({ name: 'transacciones' })
export class Transaccion {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  fecha: Date;

  @Column({ type: 'int' })
  cantidad: number;

  @Column({
    type: 'enum',
    enum: TipoSaldo,
  })
  tipoSaldo: TipoSaldo;

  @Column({
    type: 'enum',
    enum: EstadoTransaccion,
    default: EstadoTransaccion.COMPLETADA,
  })
  estado: EstadoTransaccion;

  @Column({ type: 'varchar', length: 500 })
  motivo: string;

  @ManyToOne(() => User, (user) => user.transaccionesEmitidas, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  emisor: User | null;

  @ManyToOne(() => User, (user) => user.transaccionesRecibidas, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  receptor: User | null;
}


