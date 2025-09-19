import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Transaccion, TipoTransaccion } from './transaccion.entity';
import { CreateTransaccionDto } from './dto/create-transaccion.dto';
import { User } from '../users/user.entity';

@Injectable()
export class TransaccionesService {
  constructor(
    @InjectRepository(Transaccion)
    private readonly transaccionesRepository: Repository<Transaccion>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly dataSource: DataSource,
  ) {}

  async asignar(
    createTransaccionDto: CreateTransaccionDto,
  ): Promise<Transaccion> {
    const { emisorId, receptorId, cantidad, motivo, tipo } = createTransaccionDto;

    if (emisorId === receptorId) {
      throw new BadRequestException('Un usuario no puede asignarse puntos a sí mismo.');
    }

    return this.dataSource.transaction(async (manager) => {
      const emisor = await manager.findOne(User, { where: { id: emisorId }, relations: ['role'] });
      if (!emisor) throw new NotFoundException(`Usuario emisor con ID ${emisorId} no encontrado.`);

      const receptor = await manager.findOne(User, { where: { id: receptorId }, relations: ['role'] });
      if (!receptor) throw new NotFoundException(`Usuario receptor con ID ${receptorId} no encontrado.`);

      const emisorRole = emisor.role.nombre.toUpperCase();
      const receptorRole = receptor.role.nombre.toUpperCase();

      switch (emisorRole) {
        case 'ADMIN':
          if (tipo === TipoTransaccion.MERITO && ['EMPLEADO', 'JEFE'].includes(receptorRole)) {
            receptor.saldoMeritos += cantidad;
            await manager.save(receptor);
          } else if (tipo === TipoTransaccion.ASIGNACION && receptorRole === 'SUBADMIN') {
            receptor.saldoAsignar += cantidad;
            await manager.save(receptor);
          } else {
            throw new ForbiddenException('Operación no permitida para el rol del Administrador.');
          }
          break;

        case 'SUBADMIN':
          if (emisor.saldoAsignar < cantidad) {
            throw new BadRequestException('Saldo insuficiente para realizar la transacción.');
          }
          if (tipo === TipoTransaccion.MERITO && ['EMPLEADO', 'JEFE'].includes(receptorRole)) {
            emisor.saldoAsignar -= cantidad;
            receptor.saldoMeritos += cantidad;
            await manager.save([emisor, receptor]);
          } else if (tipo === TipoTransaccion.ASIGNACION && receptorRole === 'SUBADMIN') {
            emisor.saldoAsignar -= cantidad;
            receptor.saldoAsignar += cantidad;
            await manager.save([emisor, receptor]);
          } else {
            throw new ForbiddenException('Operación no permitida para el rol del SubAdmin.');
          }
          break;

        case 'EMPLEADO':
        case 'JEFE':
          throw new ForbiddenException('Este rol no puede asignar puntos.');

        default:
          throw new ForbiddenException('El rol del emisor no permite asignar puntos.');
      }

      const nuevaTransaccion = manager.create(Transaccion, {
        cantidad, motivo, tipo, emisor, receptor
      });

      return manager.save(nuevaTransaccion);
    });
  }

  findAll(): Promise<Transaccion[]> {
    return this.transaccionesRepository.find({ relations: ['emisor', 'receptor'] });
  }

  async findByUsuario(id: number): Promise<Transaccion[]> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado.`);
    }

    return this.transaccionesRepository.find({
      where: [{ emisor: { id } }, { receptor: { id } }],
      relations: ['emisor', 'receptor'],
    });
  }
}


