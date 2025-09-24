import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Premio } from './premio.entity';
import { PremioStockMovimiento, TipoMovimientoStock } from './premio-stock-movimiento.entity';
import { CreatePremioDto } from './dto/create-premio.dto';
import { UpdatePremioDto } from './dto/update-premio.dto';
import { AjusteStockDto } from './dto/ajuste-stock.dto';
import { FiltroPremiosDto } from './dto/filtro-premios.dto';
import { User } from '../users/user.entity';

@Injectable()
export class PremiosService {
  constructor(
    @InjectRepository(Premio) private readonly premioRepo: Repository<Premio>,
    @InjectRepository(PremioStockMovimiento)
    private readonly movRepo: Repository<PremioStockMovimiento>,
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreatePremioDto): Promise<Premio> {
    if (dto.codigo) {
      const exists = await this.premioRepo.findOne({ where: { codigo: dto.codigo } });
      if (exists) throw new BadRequestException('El código de premio ya existe');
    }

    return await this.dataSource.transaction(async (manager) => {
      const premio = manager.create(Premio, {
        nombre: dto.nombre,
        codigo: dto.codigo ?? null,
        descripcion: dto.descripcion ?? null,
        costoMeritos: dto.costoMeritos,
        estado: dto.estado ?? true,
        stockActual: 0,
      });
      const saved = await manager.save(Premio, premio);

      const stockInicial = dto.stockInicial ?? 0;
      if (stockInicial > 0) {
        const delta = this.calcularDelta(TipoMovimientoStock.INICIAL, stockInicial);
        await this.aplicarMovimientoStock(manager, saved, {
          tipo: TipoMovimientoStock.INICIAL,
          cantidad: delta, // signed delta
          motivo: 'Stock inicial',
        });
        const premioActualizado = await manager.findOneBy(Premio, { id: saved.id });
        if (!premioActualizado) {
          throw new Error('No se pudo recuperar el premio recién creado');
        }
        return premioActualizado;
      }

      return saved;
    });
  }

  async findAll(filtro: FiltroPremiosDto) {
    const { estado, search, page = 1, limit = 10 } = filtro;
    const qb = this.premioRepo.createQueryBuilder('p');

    if (estado !== undefined) qb.andWhere('p.estado = :estado', { estado });
    if (search) qb.andWhere('(LOWER(p.nombre) LIKE :q OR LOWER(p.codigo) LIKE :q)', { q: `%${search.toLowerCase()}%` });

    qb.orderBy('p.createdAt', 'DESC').skip((page - 1) * limit).take(limit);

    const [items, total] = await qb.getManyAndCount();
    return { items, total, page, limit };
  }

  async findOne(id: number): Promise<Premio> {
    const premio = await this.premioRepo.findOne({ where: { id } });
    if (!premio) throw new NotFoundException('Premio no encontrado');
    return premio;
  }

  async update(id: number, dto: UpdatePremioDto): Promise<Premio> {
    const premio = await this.findOne(id);

    if (dto.codigo && dto.codigo !== premio.codigo) {
      const exists = await this.premioRepo.findOne({ where: { codigo: dto.codigo } });
      if (exists) throw new BadRequestException('El código de premio ya existe');
    }

    Object.assign(premio, {
      nombre: dto.nombre ?? premio.nombre,
      codigo: dto.codigo ?? premio.codigo,
      descripcion: dto.descripcion ?? premio.descripcion,
      costoMeritos: dto.costoMeritos ?? premio.costoMeritos,
      estado: dto.estado ?? premio.estado,
    });
    return await this.premioRepo.save(premio);
  }

  async toggleEstado(id: number, estado: boolean): Promise<Premio> {
    const premio = await this.findOne(id);
    premio.estado = estado;
    return await this.premioRepo.save(premio);
  }

  async crearMovimientoStock(idPremio: number, dto: AjusteStockDto): Promise<Premio> {
    const premio = await this.findOne(idPremio);
    let usuario: User | null = null;
    if (dto.usuarioId) {
      usuario = await this.userRepo.findOne({ where: { id: dto.usuarioId } });
      if (!usuario) throw new BadRequestException('Usuario no encontrado para el movimiento');
    }

    return await this.dataSource.transaction(async (manager) => {
      const reloaded = await manager.findOneBy(Premio, { id: premio.id });
      if (!reloaded) throw new NotFoundException('Premio no encontrado');

      const delta = this.calcularDelta(dto.tipo, dto.cantidad);
      const nuevoStock = reloaded.stockActual + delta;
      if (nuevoStock < 0) throw new BadRequestException('Stock insuficiente para realizar el movimiento');

      await this.aplicarMovimientoStock(manager, reloaded, {
        tipo: dto.tipo,
        cantidad: delta, // signed delta stored in movimiento
        motivo: dto.motivo,
        usuario: usuario ?? null,
      });
      // aplicarMovimientoStock ya actualiza y persiste el stockActual
      const premioActualizado = await manager.findOneBy(Premio, { id: reloaded.id });
      if (!premioActualizado) {
        throw new Error('No se pudo recuperar el premio actualizado');
      }
      return premioActualizado;
    });
  }

  async listarMovimientos(idPremio: number, page = 1, limit = 20) {
    const premio = await this.findOne(idPremio);
    const [items, total] = await this.movRepo.findAndCount({
      where: { premio: { id: premio.id } },
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
      relations: ['premio', 'usuario'],
    });
    return { items, total, page, limit };
  }

  private calcularDelta(tipo: TipoMovimientoStock, cantidad: number): number {
    switch (tipo) {
      case TipoMovimientoStock.INICIAL:
      case TipoMovimientoStock.AJUSTE_POSITIVO:
      case TipoMovimientoStock.ENTRADA_COMPRA:
      case TipoMovimientoStock.LIBERACION:
        return cantidad;
      case TipoMovimientoStock.AJUSTE_NEGATIVO:
      case TipoMovimientoStock.BAJA_DANO:
      case TipoMovimientoStock.RESERVA:
      case TipoMovimientoStock.CONSUMO_CANJE:
        return -cantidad;
      default:
        return 0;
    }
  }

  private async aplicarMovimientoStock(
    manager: any,
    premio: Premio,
    data: { tipo: TipoMovimientoStock; cantidad: number; motivo: string; usuario?: User | null },
  ) {
    const mov = manager.create(PremioStockMovimiento, {
      premio,
      tipo: data.tipo,
      cantidad: data.cantidad, // signed cantidad
      motivo: data.motivo,
      usuario: data.usuario ?? null,
    });
    await manager.save(PremioStockMovimiento, mov);
    // actualizar stock con la cantidad firmada
    premio.stockActual = premio.stockActual + data.cantidad;
    await manager.save(Premio, premio);
  }

  async actualizarImagen(id: number, imagenPath: string): Promise<Premio> {
    const premio = await this.findOne(id);
    premio.imagenPath = imagenPath;
    return await this.premioRepo.save(premio);
  }
}
