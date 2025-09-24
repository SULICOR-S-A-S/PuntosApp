import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PremiosService } from './premios.service';
import { PremiosController } from './premios.controller';
import { Premio } from './premio.entity';
import { PremioStockMovimiento } from './premio-stock-movimiento.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Premio, PremioStockMovimiento, User])],
  controllers: [PremiosController],
  providers: [PremiosService],
  exports: [PremiosService],
})
export class PremiosModule {}
