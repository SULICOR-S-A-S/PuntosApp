import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { TransaccionesService } from './transacciones.service';
import { CreateTransaccionDto } from './dto/create-transaccion.dto';
import { UpdateTransaccionDto } from './dto/update-transaccion.dto';

@ApiTags('Transacciones')
@ApiBearerAuth()
@Controller('transacciones')
export class TransaccionesController {
  constructor(private readonly transaccionesService: TransaccionesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva transacción', description: 'Crea una nueva transacción entre usuarios con puntos específicos.' })
  create(@Body() dto: CreateTransaccionDto) {
    return this.transaccionesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las transacciones', description: 'Retorna la lista completa de transacciones con sus emisores y receptores.' })
  findAll() {
    return this.transaccionesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una transacción por su ID', description: 'Retorna los datos de una transacción específica identificada por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.transaccionesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una transacción', description: 'Actualiza los datos de una transacción existente identificada por su ID.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTransaccionDto) {
    return this.transaccionesService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una transacción', description: 'Elimina permanentemente una transacción del sistema identificada por su ID.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.transaccionesService.remove(id);
  }
}


