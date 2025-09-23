import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BolsaUsuario } from './entities/bolsa-usuario.entity';
import { CreateBolsaUsuarioDto } from './dto/create-bolsa-usuario.dto';
import { UpdateBolsaUsuarioDto } from './dto/update-bolsa-usuario.dto';

@Injectable()
export class BolsaUsuarioService {
  constructor(
    @InjectRepository(BolsaUsuario)
    private readonly bolsaUsuarioRepository: Repository<BolsaUsuario>,
  ) {}

  async create(createBolsaUsuarioDto: CreateBolsaUsuarioDto): Promise<BolsaUsuario> {
    const bolsaUsuario = this.bolsaUsuarioRepository.create(createBolsaUsuarioDto);
    return await this.bolsaUsuarioRepository.save(bolsaUsuario);
  }

  async findAll(): Promise<BolsaUsuario[]> {
    return await this.bolsaUsuarioRepository.find();
  }

  async findOne(id: number): Promise<BolsaUsuario> {
    const bolsaUsuario = await this.bolsaUsuarioRepository.findOne({ where: { id } });
    if (!bolsaUsuario) {
      throw new NotFoundException(`Bolsa de usuario con ID ${id} no encontrada`);
    }
    return bolsaUsuario;
  }

  async findByUsuarioId(usuarioId: number): Promise<BolsaUsuario> {
    const bolsaUsuario = await this.bolsaUsuarioRepository.findOne({ 
      where: { idusuario: usuarioId } 
    });
    if (!bolsaUsuario) {
      throw new NotFoundException(`Bolsa de usuario no encontrada para el usuario con ID ${usuarioId}`);
    }
    return bolsaUsuario;
  }

  async update(id: number, updateBolsaUsuarioDto: UpdateBolsaUsuarioDto): Promise<BolsaUsuario> {
    const bolsaUsuario = await this.bolsaUsuarioRepository.preload({
      id,
      ...updateBolsaUsuarioDto,
    });

    if (!bolsaUsuario) {
      throw new NotFoundException(`Bolsa de usuario con ID ${id} no encontrada`);
    }

    return await this.bolsaUsuarioRepository.save(bolsaUsuario);
  }

  async remove(id: number): Promise<void> {
    const result = await this.bolsaUsuarioRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Bolsa de usuario con ID ${id} no encontrada`);
    }
  }

  async incrementarSaldo(id: number, monto: number): Promise<BolsaUsuario> {
    const bolsaUsuario = await this.findOne(id);
    bolsaUsuario.total = Number(bolsaUsuario.total) + Number(monto);
    return await this.bolsaUsuarioRepository.save(bolsaUsuario);
  }

  async decrementarSaldo(id: number, monto: number): Promise<BolsaUsuario> {
    const bolsaUsuario = await this.findOne(id);
    
    if (Number(bolsaUsuario.total) < Number(monto)) {
      throw new Error('Saldo insuficiente para realizar la operación');
    }
    
    bolsaUsuario.total = Number(bolsaUsuario.total) - Number(monto);
    return await this.bolsaUsuarioRepository.save(bolsaUsuario);
  }
}
