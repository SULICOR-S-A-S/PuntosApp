import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SaldosService } from './saldos.service';
import { CreateSaldoDto } from './dto/create-saldo.dto';
import { UpdateSaldoDto } from './dto/update-saldo.dto';

@ApiTags('Saldos')
@ApiBearerAuth()
@Controller('saldos')
export class SaldosController {
  constructor(private readonly saldosService: SaldosService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo saldo', description: 'Crea un nuevo registro de saldo para un usuario específico.' })
  create(@Body() dto: CreateSaldoDto) {
    return this.saldosService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los saldos', description: 'Retorna la lista completa de saldos con sus usuarios asociados.' })
  findAll() {
    return this.saldosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un saldo por su ID', description: 'Retorna los datos de un saldo específico identificado por su ID.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.saldosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un saldo', description: 'Actualiza los datos de un saldo existente identificado por su ID.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSaldoDto) {
    return this.saldosService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un saldo', description: 'Elimina permanentemente un saldo del sistema identificado por su ID.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.saldosService.remove(id);
  }
}


