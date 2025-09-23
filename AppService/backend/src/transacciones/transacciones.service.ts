import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Transaccion, TipoSaldo, EstadoTransaccion } from './transaccion.entity';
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
   * Valida si una transacción está permitida según las reglas de negocio
   * @param emisorRolId ID del rol del emisor
   * @param receptorRolId ID del rol del receptor
   * @param tipoSaldo Tipo de saldo al que se sumarán los puntos (ASIGNAR o MERITO)
   * @returns true si la operación está permitida, false en caso contrario
   */
  private validarPermisosTransaccion(
    emisorRolId: number,
    receptorRolId: number,
    tipoSaldo: TipoSaldo,
  ): boolean {
    switch (emisorRolId) {
      case 3: // ADMINISTRADOR
        // Admin puede asignar méritos a Jefes (1) y Empleados (2)
        if (tipoSaldo === TipoSaldo.MERITO && [1, 2].includes(receptorRolId)) {
          return true;
        }
        // Admin puede asignar puntos de asignación a SubAdministradores (4)
        if (tipoSaldo === TipoSaldo.ASIGNAR && receptorRolId === 4) {
          return true;
        }
        return false;

      case 4: // SUBADMINISTRADOR
        // SubAdmin puede dar méritos a Jefes (1) y Empleados (2)
        if (tipoSaldo === TipoSaldo.MERITO && [1, 2].includes(receptorRolId)) {
          return true;
        }
        // SubAdmin puede dar puntos de asignación a Jefes (1) para que los repartan
        if (tipoSaldo === TipoSaldo.ASIGNAR && receptorRolId === 1) {
          return true;
        }
        // SubAdmin puede transferir puntos de asignación a otros SubAdmins (4)
        if (tipoSaldo === TipoSaldo.ASIGNAR && receptorRolId === 4) {
          return true;
        }
        return false;

      case 1: // JEFE
        // Jefe puede usar puntos de asignación para dar méritos a Empleados (2)
        if (tipoSaldo === TipoSaldo.MERITO && receptorRolId === 2) {
          return true;
        }
        return false;

      case 2: // EMPLEADO
        // Empleados no pueden asignar puntos
        return false;

      default:
        return false;
    }
  }

  /**
   * Asigna puntos de un usuario a otro según las reglas de negocio
   * @param createTransaccionDto Datos de la transacción
   * @returns Transacción creada
   */
  async asignar(
    createTransaccionDto: CreateTransaccionDto,
  ): Promise<Transaccion> {
    const { emisorId, receptorId, cantidad, motivo, tipoSaldo } = createTransaccionDto;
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

      // Validar permisos usando la función centralizada
      if (!this.validarPermisosTransaccion(emisor.role.id, receptor.role.id, tipoSaldo)) {
        throw new ForbiddenException(`Operación no permitida: ${emisor.role.nombre} no puede realizar transacciones de tipo ${tipoSaldo} hacia ${receptor.role.nombre}.`);
      }

      // Nueva lógica simplificada: siempre descontar de saldoAsignar del emisor (excepto Admin)
      // tipoSaldo solo determina dónde se suman los puntos en el receptor
      
      // Administrador (ID: 3) - Saldo ilimitado
      if (emisor.role.id === 3) {
        this.logger.debug('Procesando como Administrador - saldo ilimitado');
        // Admin no descuenta de ningún saldo, solo suma al receptor
        if (tipoSaldo === TipoSaldo.MERITO) {
          receptor.saldoMeritos += cantidad;
        } else if (tipoSaldo === TipoSaldo.ASIGNAR || tipoSaldo === TipoSaldo.ASIGNACION) {
          receptor.saldoAsignar += cantidad;
        }
        await manager.save(receptor);
      } else {
        // Todos los demás roles: siempre descontar de saldoAsignar del emisor
        this.logger.debug(`Procesando rol ${emisor.role.id} - descuento de saldoAsignar`);
        
        // Verificar saldo suficiente
        if (emisor.saldoAsignar < cantidad) {
          throw new BadRequestException('Saldo insuficiente para realizar la transacción.');
        }

        // Descontar siempre del saldoAsignar del emisor
        emisor.saldoAsignar -= cantidad;

        // Sumar al saldo correspondiente del receptor según tipoSaldo
        if (tipoSaldo === TipoSaldo.MERITO) {
          receptor.saldoMeritos += cantidad;
        } else if (tipoSaldo === TipoSaldo.ASIGNAR || tipoSaldo === TipoSaldo.ASIGNACION) {
          receptor.saldoAsignar += cantidad;
        }

        await manager.save([emisor, receptor]);
      }

      // Crear registro de la transacción
      const nuevaTransaccion = manager.create(Transaccion, {
        cantidad,
        motivo,
        tipoSaldo,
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


