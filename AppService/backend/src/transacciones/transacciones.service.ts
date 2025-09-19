import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaccion } from './transaccion.entity';
import { CreateTransaccionDto } from './dto/create-transaccion.dto';
import { UpdateTransaccionDto } from './dto/update-transaccion.dto';
import { User } from '../users/user.entity';

@Injectable()
export class TransaccionesService {
  constructor(
    @InjectRepository(Transaccion)
    private readonly transaccionesRepository: Repository<Transaccion>,
  ) {}

  create(data: CreateTransaccionDto) {
    const tx = this.transaccionesRepository.create({
      fecha: data.fecha,
      cantidad: data.cantidad,
      tipo: data.tipo,
      estado: data.estado,
      emisor: data.emisorId ? ({ id: data.emisorId } as User) : null,
      receptor: data.receptorId ? ({ id: data.receptorId } as User) : null,
    });
    return this.transaccionesRepository.save(tx);
  }

  findAll() {
    return this.transaccionesRepository.find({ relations: ['emisor', 'receptor'] });
  }

  async findOne(id: number) {
    const tx = await this.transaccionesRepository.findOne({ where: { id }, relations: ['emisor', 'receptor'] });
    if (!tx) throw new NotFoundException('Transaccion no encontrada');
    return tx;
  }

  async update(id: number, data: UpdateTransaccionDto) {
    const partial: Partial<Transaccion> = { ...data } as any;
    if (data.emisorId !== undefined) (partial as any).emisor = data.emisorId ? ({ id: data.emisorId } as User) : null;
    if (data.receptorId !== undefined) (partial as any).receptor = data.receptorId ? ({ id: data.receptorId } as User) : null;
    await this.transaccionesRepository.update(id, partial);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.transaccionesRepository.delete(id);
    return { deleted: true };
  }
}


