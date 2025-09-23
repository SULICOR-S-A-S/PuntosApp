import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Transaccion, TipoTransaccion, EstadoTransaccion } from './transaccion.entity';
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

  private readonly logger = new Logger(TransaccionesService.name);

  /**
   * Asigna puntos de un usuario a otro según las reglas de negocio
   * @param createTransaccionDto Datos de la transacción
   * @returns Transacción creada
   */
  async asignar(
    createTransaccionDto: CreateTransaccionDto,
  ): Promise<Transaccion> {
    const { emisorId, receptorId, cantidad, motivo, tipo } = createTransaccionDto;
    this.logger.debug(`Iniciando transacción: ${JSON.stringify(createTransaccionDto)}`);

    if (emisorId === receptorId) {
      throw new BadRequestException('Un usuario no puede asignarse puntos a sí mismo.');
    }

    return this.dataSource.transaction(async (manager) => {
      // Cargar emisor y receptor con sus roles
      const [emisor, receptor] = await Promise.all([
        manager.findOne(User, { where: { id: emisorId }, relations: ['role'] }),
        manager.findOne(User, { where: { id: receptorId }, relations: ['role'] }),
      ]);

      if (!emisor) {
        throw new NotFoundException(`Usuario emisor con ID ${emisorId} no encontrado.`);
      }
      if (!receptor) {
        throw new NotFoundException(`Usuario receptor con ID ${receptorId} no encontrado.`);
      }

      this.logger.debug(`Emisor: ${emisor.id} (Rol ID: ${emisor.role.id})`);
      this.logger.debug(`Receptor: ${receptor.id} (Rol ID: ${receptor.role.id})`);

      // Verificar si el rol del emisor permite asignar puntos
      if (!emisor.role.permiteAsignar) {
        throw new ForbiddenException('El rol del emisor no permite asignar puntos.');
      }

      // Lógica basada en el ID del rol del emisor
      switch (emisor.role.id) {
        // Administrador (ID: 3) - Tiene reglas especiales sin restricciones
        case 3: // ADMINISTRADOR
          this.logger.debug('Procesando como Administrador');
          if (tipo === TipoTransaccion.MERITO && [1, 2].includes(receptor.role.id)) {
            // Admin puede asignar méritos a Jefes (1) y Empleados (2) sin restricciones
            receptor.saldoMeritos += cantidad;
            await manager.save(receptor);
          } else if (tipo === TipoTransaccion.ASIGNACION && receptor.role.id === 4) {
            // Admin puede asignar puntos de asignación a SubAdministradores (4) sin restricciones
            receptor.saldoAsignar += cantidad;
            await manager.save(receptor);
          } else {
            throw new ForbiddenException('Operación no permitida para el rol del Administrador.');
          }
          break;

        // SubAdministrador (ID: 4) - Tiene restricciones de saldo
        case 4: // SUBADMINISTRADOR
          this.logger.debug('Procesando como SubAdministrador');
          // Verificar si tiene saldo suficiente
          if (emisor.saldoAsignar < cantidad) {
            throw new BadRequestException('Saldo insuficiente para realizar la transacción.');
          }

          if (tipo === TipoTransaccion.MERITO && [1, 2].includes(receptor.role.id)) {
            // SubAdmin puede dar méritos a Jefes (1) y Empleados (2)
            emisor.saldoAsignar -= cantidad;
            receptor.saldoMeritos += cantidad;
            await manager.save([emisor, receptor]);
          } else if (tipo === TipoTransaccion.ASIGNACION && receptor.role.id === 4) {
            // SubAdmin puede transferir puntos de asignación a otro SubAdmin (4)
            emisor.saldoAsignar -= cantidad;
            receptor.saldoAsignar += cantidad;
            await manager.save([emisor, receptor]);
          } else {
            throw new ForbiddenException('Operación no permitida para el rol del SubAdministrador.');
          }
          break;

        // Jefe (ID: 1) y Empleado (ID: 2) - No pueden asignar puntos
        case 1: // JEFE
        case 2: // EMPLEADO
          this.logger.warn(`Intento de asignación por usuario sin permisos: ${emisor.id}`);
          throw new ForbiddenException('Este rol no tiene permisos para asignar puntos.');

        default:
          this.logger.warn(`Rol no reconocido: ${emisor.role.id}`);
          throw new ForbiddenException('Rol no reconocido o sin permisos para asignar puntos.');
      }

      // Crear registro de la transacción
      const nuevaTransaccion = manager.create(Transaccion, {
        cantidad,
        motivo,
        tipo,
        emisor,
        receptor,
        estado: EstadoTransaccion.COMPLETADA,
        fecha: new Date(),
      });

      this.logger.debug(`Transacción completada: ${JSON.stringify(nuevaTransaccion)}`);
      return manager.save(Transaccion, nuevaTransaccion);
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


