import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegistrosService } from './registros.service';
import { RegistrosController } from './registros.controller';
import { Registro } from './registro.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Registro, User])],
  controllers: [RegistrosController],
  providers: [RegistrosService],
  exports: [RegistrosService, TypeOrmModule],
})
export class RegistrosModule {}


