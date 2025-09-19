import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ name: 'roles' })
@Unique(['nombre'])
export class Role {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50 })
  nombre: string; // 'ADMIN' | 'SUBADMIN' | 'JEFE' | 'EMPLEADO'

  @Column({ type: 'boolean', default: false })
  permiteAsignar: boolean;

  @OneToMany(() => User, (user) => user.role)
  users: User[];
}


