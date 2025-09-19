import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ name: 'saldos' })
export class Saldo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 20 })
  tipo: 'MÉRITO' | 'ASIGNACIÓN';

  @Column({ type: 'int' })
  cantidad: number;

  @ManyToOne(() => User, (user) => user.saldos, { onDelete: 'CASCADE' })
  user: User;
}


