import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ name: 'registros' })
export class Registro {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'timestamp with time zone' })
  fecha: Date;

  @Column({ type: 'varchar', length: 255 })
  descripcion: string;

  @Column({ type: 'int' })
  puntosAsignados: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user: User;
}


