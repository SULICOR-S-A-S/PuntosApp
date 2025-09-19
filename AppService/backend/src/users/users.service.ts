import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { Role } from '../roles/role.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Role)
    private readonly rolesRepository: Repository<Role>,
  ) {}

  async create(data: CreateUserDto) {
    // Verificar si el email ya existe
    const existingUser = await this.usersRepository.findOne({ where: { email: data.email } });
    if (existingUser) {
      throw new ConflictException('El email ya está registrado');
    }

    // Obtener el rol para verificar permisos
    const role = await this.rolesRepository.findOne({ where: { id: data.roleId } });
    if (!role) {
      throw new NotFoundException('Rol no encontrado');
    }

    // Encriptar la contraseña
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = this.usersRepository.create({
      nombre: data.nombre,
      cargo: data.cargo,
      email: data.email,
      password: hashedPassword,
      estado: data.estado ?? true,
      saldoMeritos: 0, // Siempre inicializar en 0
      saldoAsignar: role.permiteAsignar ? 0 : 0, // Solo si el rol permite asignar
      role: { id: data.roleId } as Role,
    });
    return this.usersRepository.save(user);
  }

  findAll(): Promise<User[]> {
    return this.usersRepository.find({ relations: ['role'] });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id }, relations: ['role'] });
    if (!user) throw new NotFoundException('User no encontrado');
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email }, relations: ['role'] });
  }

  async update(id: number, data: UpdateUserDto) {
    const partial: Partial<User> = { ...data } as any;
    
    // Si se actualiza la contraseña, encriptarla
    if (data.password) {
      partial.password = await bcrypt.hash(data.password, 10);
    }
    
    // Si se cambia el rol, verificar permisos de asignación
    if (data.roleId) {
      const role = await this.rolesRepository.findOne({ where: { id: data.roleId } });
      if (!role) {
        throw new NotFoundException('Rol no encontrado');
      }
      
      // Si el nuevo rol no permite asignar, resetear saldoAsignar a 0
      if (!role.permiteAsignar) {
        partial.saldoAsignar = 0;
      }
      
      (partial as any).role = { id: data.roleId } as Role;
    }
    
    await this.usersRepository.update(id, partial);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.usersRepository.delete(id);
    return { deleted: true };
  }
}


