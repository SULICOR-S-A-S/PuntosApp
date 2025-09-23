import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { BolsaUsuarioService } from './bolsa-usuario.service';
import { CreateBolsaUsuarioDto } from './dto/create-bolsa-usuario.dto';
import { UpdateBolsaUsuarioDto } from './dto/update-bolsa-usuario.dto';
import { BolsaUsuario } from './entities/bolsa-usuario.entity';

@ApiTags('bolsa-usuario')
@Controller('bolsa-usuario')
export class BolsaUsuarioController {
  constructor(private readonly bolsaUsuarioService: BolsaUsuarioService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva bolsa de usuario' })
  @ApiResponse({ status: 201, description: 'Bolsa de usuario creada exitosamente', type: BolsaUsuario })
  create(@Body() createBolsaUsuarioDto: CreateBolsaUsuarioDto) {
    return this.bolsaUsuarioService.create(createBolsaUsuarioDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las bolsas de usuario' })
  @ApiResponse({ status: 200, description: 'Lista de bolsas de usuario', type: [BolsaUsuario] })
  findAll() {
    return this.bolsaUsuarioService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una bolsa de usuario por ID' })
  @ApiParam({ name: 'id', description: 'ID de la bolsa de usuario', type: Number })
  @ApiResponse({ status: 200, description: 'Bolsa de usuario encontrada', type: BolsaUsuario })
  @ApiResponse({ status: 404, description: 'Bolsa de usuario no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bolsaUsuarioService.findOne(id);
  }

  @Get('usuario/:usuarioId')
  @ApiOperation({ summary: 'Obtener la bolsa de un usuario específico' })
  @ApiParam({ name: 'usuarioId', description: 'ID del usuario', type: Number })
  @ApiResponse({ status: 200, description: 'Bolsa de usuario encontrada', type: BolsaUsuario })
  @ApiResponse({ status: 404, description: 'Bolsa de usuario no encontrada para el usuario especificado' })
  findByUsuarioId(@Param('usuarioId', ParseIntPipe) usuarioId: number) {
    return this.bolsaUsuarioService.findByUsuarioId(usuarioId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una bolsa de usuario' })
  @ApiParam({ name: 'id', description: 'ID de la bolsa de usuario a actualizar', type: Number })
  @ApiResponse({ status: 200, description: 'Bolsa de usuario actualizada', type: BolsaUsuario })
  @ApiResponse({ status: 404, description: 'Bolsa de usuario no encontrada' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBolsaUsuarioDto: UpdateBolsaUsuarioDto,
  ) {
    return this.bolsaUsuarioService.update(id, updateBolsaUsuarioDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una bolsa de usuario' })
  @ApiParam({ name: 'id', description: 'ID de la bolsa de usuario a eliminar', type: Number })
  @ApiResponse({ status: 200, description: 'Bolsa de usuario eliminada' })
  @ApiResponse({ status: 404, description: 'Bolsa de usuario no encontrada' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bolsaUsuarioService.remove(id);
  }

  @Post(':id/incrementar')
  @ApiOperation({ summary: 'Incrementar el saldo de una bolsa de usuario' })
  @ApiParam({ name: 'id', description: 'ID de la bolsa de usuario', type: Number })
  @ApiResponse({ status: 200, description: 'Saldo incrementado exitosamente', type: BolsaUsuario })
  @ApiResponse({ status: 404, description: 'Bolsa de usuario no encontrada' })
  incrementarSaldo(
    @Param('id', ParseIntPipe) id: number,
    @Body('monto') monto: number,
  ) {
    return this.bolsaUsuarioService.incrementarSaldo(id, monto);
  }

  @Post(':id/decrementar')
  @ApiOperation({ summary: 'Decrementar el saldo de una bolsa de usuario' })
  @ApiParam({ name: 'id', description: 'ID de la bolsa de usuario', type: Number })
  @ApiResponse({ status: 200, description: 'Saldo decrementado exitosamente', type: BolsaUsuario })
  @ApiResponse({ status: 400, description: 'Saldo insuficiente' })
  @ApiResponse({ status: 404, description: 'Bolsa de usuario no encontrada' })
  decrementarSaldo(
    @Param('id', ParseIntPipe) id: number,
    @Body('monto') monto: number,
  ) {
    return this.bolsaUsuarioService.decrementarSaldo(id, monto);
  }
}
