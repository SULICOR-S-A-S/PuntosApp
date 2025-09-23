import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { TransaccionesService } from './transacciones.service';
import { CreateTransaccionDto } from './dto/create-transaccion.dto';

@ApiTags('Transacciones')
@ApiBearerAuth()
@Controller('transacciones')
export class TransaccionesController {
  constructor(private readonly transaccionesService: TransaccionesService) {}

  @Post('asignar')
  @ApiOperation({
    summary: 'Asignar puntos según la jerarquía de roles y tipo de saldo.',
    description: `
      Permite la asignación de puntos con las siguientes reglas de negocio:
      
      **Regla principal de descuento:**
      - Todas las transacciones descontan siempre del \`saldoAsignar\` del emisor.
      - **EXCEPCIÓN**: El Admin tiene saldo ilimitado (no se descuenta).
      - Nunca se descuenta de \`saldoMeritos\` al hacer una asignación.
      
      **Campo tipoSaldo:**
      - \`tipoSaldo\` NO define de dónde se descuenta (siempre es \`saldoAsignar\`).
      - \`tipoSaldo\` define a qué saldo se suman los puntos en el receptor:
        - \`tipoSaldo = 'ASIGNAR'\` → los puntos se suman al \`saldoAsignar\` del receptor.
        - \`tipoSaldo = 'MERITO'\` → los puntos se suman al \`saldoMeritos\` del receptor.
      
      **Permisos por rol:**
      - **ADMIN**: Puede asignar a SubAdmins y otorgar méritos a Jefes/Empleados (saldo ilimitado).
      - **SUBADMIN**: Puede asignar a Jefes/SubAdmins y otorgar méritos a Jefes/Empleados (descuenta de su \`saldoAsignar\`).
      - **JEFE**: Puede otorgar méritos a Empleados (descuenta de su \`saldoAsignar\`).
      - **EMPLEADO**: No puede asignar puntos.
    `,
  })
  @ApiBody({
    type: CreateTransaccionDto,
    examples: {
      adminAsignarSubadmin: {
        summary: 'Admin asigna saldo a SubAdmin',
        description: 'Admin con saldo ilimitado asigna puntos de asignación a SubAdmin',
        value: {
          emisorId: 1,
          receptorId: 2,
          cantidad: 500,
          motivo: 'Asignación de saldo para el mes',
          tipoSaldo: 'ASIGNAR',
        },
      },
      adminMeritoEmpleado: {
        summary: 'Admin otorga mérito a Empleado',
        description: 'Admin con saldo ilimitado otorga méritos a Empleado',
        value: {
          emisorId: 1,
          receptorId: 3,
          cantidad: 100,
          motivo: 'Reconocimiento por proyecto exitoso',
          tipoSaldo: 'MERITO',
        },
      },
      subadminMeritoEmpleado: {
        summary: 'SubAdmin otorga mérito a Empleado',
        description: 'SubAdmin descuenta de su saldoAsignar y suma a saldoMeritos del Empleado',
        value: {
          emisorId: 2,
          receptorId: 3,
          cantidad: 50,
          motivo: 'Reconocimiento por desempeño excepcional',
          tipoSaldo: 'MERITO',
        },
      },
      jefeMeritoEmpleado: {
        summary: 'Jefe otorga mérito a Empleado',
        description: 'Jefe descuenta de su saldoAsignar y suma a saldoMeritos del Empleado',
        value: {
          emisorId: 4,
          receptorId: 3,
          cantidad: 25,
          motivo: 'Buen trabajo en la tarea asignada',
          tipoSaldo: 'MERITO',
        },
      },
    },
  })
  @UsePipes(new ValidationPipe({ whitelist: true }))
  asignarPuntos(@Body() createTransaccionDto: CreateTransaccionDto) {
    return this.transaccionesService.asignar(createTransaccionDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todas las transacciones (solo admin)',
  })
  findAll() {
    return this.transaccionesService.findAll();
  }

  @Get('usuario/:id')
  @ApiOperation({
    summary: 'Obtener historial de transacciones de un usuario',
  })
  findByUsuario(@Param('id', ParseIntPipe) id: number) {
    return this.transaccionesService.findByUsuario(id);
  }
}


