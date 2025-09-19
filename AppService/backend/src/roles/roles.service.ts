import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './role.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly rolesRepository: Repository<Role>,
  ) {}

  create(data: CreateRoleDto) {
    const role = this.rolesRepository.create(data);
    return this.rolesRepository.save(role);
  }

  findAll() {
    return this.rolesRepository.find({ relations: ['users'] });
  }

  async findOne(id: number) {
    const role = await this.rolesRepository.findOne({ where: { id }, relations: ['users'] });
    if (!role) throw new NotFoundException('Role no encontrado');
    return role;
  }

  async update(id: number, data: UpdateRoleDto) {
    await this.rolesRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.rolesRepository.delete(id);
    return { deleted: true };
  }
}


