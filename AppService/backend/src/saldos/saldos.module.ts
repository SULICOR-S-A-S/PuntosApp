import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SaldosService } from './saldos.service';
import { SaldosController } from './saldos.controller';
import { Saldo } from './saldo.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Saldo, User])],
  controllers: [SaldosController],
  providers: [SaldosService],
  exports: [SaldosService, TypeOrmModule],
})
export class SaldosModule {}


