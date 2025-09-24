import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { RegistrosModule } from './registros/registros.module';
import { BolsaUsuarioModule } from './bolsa-usuario/bolsa-usuario.module';
import { RolesModule } from './roles/roles.module';
import { SaldosModule } from './saldos/saldos.module';
import { TransaccionesModule } from './transacciones/transacciones.module';
import { AuthModule } from './auth/auth.module';
import { PremiosModule } from './premios/premios.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ['.env'] }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        host: process.env.DB_HOST,
        port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME || 'PuntosApp',
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    AuthModule,
    UsersModule,
    RegistrosModule,
    BolsaUsuarioModule,
    RolesModule,
    SaldosModule,
    TransaccionesModule,
    PremiosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
