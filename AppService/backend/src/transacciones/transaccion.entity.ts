import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ name: 'transacciones' })
export class Transaccion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'timestamp with time zone' })
  fecha: Date;

  @Column({ type: 'int' })
  cantidad: number;

  @Column({ type: 'varchar', length: 20 })
  tipo: 'MÉRITO' | 'ASIGNACIÓN' | 'GASTO';

  @Column({ type: 'varchar', length: 20 })
  estado: 'REGISTRADA' | 'REVERSADA';

  @ManyToOne(() => User, (user) => user.transaccionesEmitidas, { onDelete: 'SET NULL', nullable: true })
  emisor: User | null;

  @ManyToOne(() => User, (user) => user.transaccionesRecibidas, { onDelete: 'SET NULL', nullable: true })
  receptor: User | null;
}


