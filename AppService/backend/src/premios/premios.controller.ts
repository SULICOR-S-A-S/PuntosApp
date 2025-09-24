import {
  BadRequestException,
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { PremiosService } from './premios.service';
import { CreatePremioDto } from './dto/create-premio.dto';
import { UpdatePremioDto } from './dto/update-premio.dto';
import { AjusteStockDto } from './dto/ajuste-stock.dto';
import { FiltroPremiosDto } from './dto/filtro-premios.dto';

@ApiTags('premios')
@Controller('premios')
export class PremiosController {
  constructor(private readonly service: PremiosService) {}

  @Post()
  async create(@Body() dto: CreatePremioDto) {
    return await this.service.create(dto);
  }

  @Get()
  async findAll(@Query() filtro: FiltroPremiosDto) {
    return await this.service.findAll(filtro);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.service.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePremioDto) {
    return await this.service.update(id, dto);
  }

  @Patch(':id/estado')
  async toggleEstado(
    @Param('id', ParseIntPipe) id: number,
    @Query('estado', new ParseBoolPipe({ optional: false })) estado: boolean,
  ) {
    return await this.service.toggleEstado(id, estado);
  }

  @Post(':id/stock-movimientos')
  async crearMovimientoStock(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AjusteStockDto,
  ) {
    return await this.service.crearMovimientoStock(id, dto);
  }

  @Get(':id/stock-movimientos')
  async listarMovimientos(
    @Param('id', ParseIntPipe) id: number,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page = 1,
    @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit = 20,
  ) {
    return await this.service.listarMovimientos(id, page, limit);
  }

  // Upload de imagen del premio. Guarda archivo en uploads/premios/ y registra la ruta en DB
  @Post(':id/imagen')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        imagen: { type: 'string', format: 'binary' },
      },
    },
  })
  @UseInterceptors(
    FileInterceptor('imagen', {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const uploadPath = join(process.cwd(), 'uploads', 'premios');
          if (!existsSync(uploadPath)) {
            mkdirSync(uploadPath, { recursive: true });
          }
          cb(null, uploadPath);
        },
        filename: (req, file, cb) => {
          const ext = extname(file.originalname) || '.jpg';
          const base = `premio_${Date.now()}_${Math.round(Math.random() * 1e6)}`;
          cb(null, base + ext);
        },
      }),
      fileFilter: (req, file, cb) => {
        const allowed = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowed.includes(file.mimetype)) {
          return cb(new BadRequestException('Formato de imagen no soportado'), false);
        }
        cb(null, true);
      },
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  async uploadImagen(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: any,
  ) {
    if (!file) throw new BadRequestException('No se envió archivo');
    // Guardamos la ruta relativa para consumo posterior
    const relativePath = ['uploads', 'premios', file.filename].join('/');
    return await this.service.actualizarImagen(id, relativePath);
  }
}
