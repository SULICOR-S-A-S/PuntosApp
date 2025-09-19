import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Saldo } from './saldo.entity';
import { CreateSaldoDto } from './dto/create-saldo.dto';
import { UpdateSaldoDto } from './dto/update-saldo.dto';
import { User } from '../users/user.entity';

@Injectable()
export class SaldosService {
  constructor(
    @InjectRepository(Saldo)
    private readonly saldosRepository: Repository<Saldo>,
  ) {}

  create(data: CreateSaldoDto) {
    const saldo = this.saldosRepository.create({
      tipo: data.tipo,
      cantidad: data.cantidad,
      user: { id: data.userId } as User,
    });
    return this.saldosRepository.save(saldo);
  }

  findAll() {
    return this.saldosRepository.find({ relations: ['user'] });
  }

  async findOne(id: number) {
    const saldo = await this.saldosRepository.findOne({ where: { id }, relations: ['user'] });
    if (!saldo) throw new NotFoundException('Saldo no encontrado');
    return saldo;
  }

  async update(id: number, data: UpdateSaldoDto) {
    const partial: Partial<Saldo> = { ...data } as any;
    if (data.userId) (partial as any).user = { id: data.userId } as User;
    await this.saldosRepository.update(id, partial);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.saldosRepository.delete(id);
    return { deleted: true };
  }
}


