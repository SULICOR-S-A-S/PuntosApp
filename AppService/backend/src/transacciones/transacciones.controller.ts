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
    summary: 'Asignar puntos o méritos según la jerarquía de roles.',
    description: `
      Permite la asignación de puntos con lógica diferenciada por rol y tipo de transacción:
      - **ADMIN**:
        - Asigna saldo ilimitado a SubAdmins (tipo: ASIGNACION).
        - Otorga méritos a Empleados/Jefes (tipo: MERITO).
      - **SUBADMIN**:
        - Asigna saldo a otros SubAdmins (tipo: ASIGNACION), descontando de su propio saldo.
        - Otorga méritos a Empleados/Jefes (tipo: MERITO), descontando de su propio saldo.
      - **EMPLEADO / JEFE**: No pueden asignar puntos.
    `,
  })
  @ApiBody({
    type: CreateTransaccionDto,
    examples: {
      adminToSubadmin: {
        summary: 'Admin asigna saldo a SubAdmin',
        value: {
          emisorId: 1,
          receptorId: 2,
          cantidad: 500,
          motivo: 'Asignación de saldo para el mes',
          tipo: 'ASIGNACION',
        },
      },
      subadminToEmpleado: {
        summary: 'SubAdmin otorga mérito a Empleado',
        value: {
          emisorId: 2,
          receptorId: 3,
          cantidad: 50,
          motivo: 'Reconocimiento por desempeño excepcional',
          tipo: 'MERITO',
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


