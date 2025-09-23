import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BolsaUsuario } from './entities/bolsa-usuario.entity';
import { BolsaUsuarioService } from './bolsa-usuario.service';
import { BolsaUsuarioController } from './bolsa-usuario.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([BolsaUsuario]),
  ],
  controllers: [BolsaUsuarioController],
  providers: [BolsaUsuarioService],
  exports: [BolsaUsuarioService],
})
export class BolsaUsuarioModule {}
