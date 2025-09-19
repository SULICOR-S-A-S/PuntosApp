import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransaccionesService } from './transacciones.service';
import { TransaccionesController } from './transacciones.controller';
import { Transaccion } from './transaccion.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Transaccion, User])],
  controllers: [TransaccionesController],
  providers: [TransaccionesService],
  exports: [TransaccionesService, TypeOrmModule],
})
export class TransaccionesModule {}


