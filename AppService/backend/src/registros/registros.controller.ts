import { Controller, Get } from '@nestjs/common';
import { RegistrosService } from './registros.service';

@Controller('registros')
export class RegistrosController {
  constructor(private readonly registrosService: RegistrosService) {}

  @Get()
  findAll() {
    return this.registrosService.findAll();
  }
}


