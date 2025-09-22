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

      // Normalizar los nombres de roles eliminando espacios y convirtiendo a mayúsculas
      const emisorRole = emisor.role.nombre.trim().toUpperCase();
      const receptorRole = receptor.role.nombre.trim().toUpperCase();

      // Verificar si el rol del emisor permite asignar puntos
      if (!emisor.role.permiteAsignar) {
        throw new ForbiddenException('El rol del emisor no permite asignar puntos.');
      }

      switch (emisorRole) {
        case 'ADMINISTRADOR':
          if (tipo === TipoTransaccion.MERITO && ['EMPLEADO', 'JEFE'].includes(receptorRole)) {
            // Admin puede asignar méritos a empleados y jefes sin restricciones
            receptor.saldoMeritos += cantidad;
            await manager.save(receptor);
          } else if (tipo === TipoTransaccion.ASIGNACION && receptorRole === 'SUBADMINISTRADOR') {
            // Admin puede asignar puntos de asignación a SubAdministradores sin restricciones
            receptor.saldoAsignar += cantidad;
            await manager.save(receptor);
          } else {
            throw new ForbiddenException('Operación no permitida para el rol del Administrador.');
          }
          break;

        case 'SUBADMINISTRADOR':
          if (emisor.saldoAsignar < cantidad) {
            throw new BadRequestException('Saldo insuficiente para realizar la transacción.');
          }
          if (tipo === TipoTransaccion.MERITO && ['EMPLEADO', 'JEFE'].includes(receptorRole)) {
            // SubAdmin puede asignar méritos a empleados y jefes si tiene saldo
            emisor.saldoAsignar -= cantidad;
            receptor.saldoMeritos += cantidad;
            await manager.save([emisor, receptor]);
          } else if (tipo === TipoTransaccion.ASIGNACION && receptorRole === 'SUBADMINISTRADOR') {
            // SubAdmin puede transferir puntos de asignación a otro SubAdmin si tiene saldo
            emisor.saldoAsignar -= cantidad;
            receptor.saldoAsignar += cantidad;
            await manager.save([emisor, receptor]);
          } else {
            throw new ForbiddenException('Operación no permitida para el rol del SubAdministrador.');
          }
          break;

        case 'EMPLEADO':
        case 'JEFE':
          // Estos roles nunca deberían llegar aquí si el middleware de permisos está configurado correctamente
          throw new ForbiddenException('Este rol no tiene permisos para asignar puntos.');

        default:
          // Cualquier otro rol no permitido
          throw new ForbiddenException('Rol no reconocido o sin permisos para asignar puntos.');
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


