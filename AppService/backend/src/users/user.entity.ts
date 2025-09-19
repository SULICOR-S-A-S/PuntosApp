import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Role } from '../roles/role.entity';
import { Saldo } from '../saldos/saldo.entity';
import { Transaccion } from '../transacciones/transaccion.entity';

@Entity({ name: 'users' })
@Unique(['email'])
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 150 })
  cargo: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  password: string;

  @Column({ type: 'boolean', default: true })
  estado: boolean;

  @Column({ type: 'int', default: 0 })
  saldoMeritos: number;

  @Column({ type: 'int', default: 0 })
  saldoAsignar: number;

  @ManyToOne(() => Role, (role) => role.users, { nullable: false })
  role: Role;

  @OneToMany(() => Saldo, (saldo) => saldo.user)
  saldos: Saldo[];

  @OneToMany(() => Transaccion, (tx) => tx.emisor)
  transaccionesEmitidas: Transaccion[];

  @OneToMany(() => Transaccion, (tx) => tx.receptor)
  transaccionesRecibidas: Transaccion[];
}


