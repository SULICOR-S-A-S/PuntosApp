import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { TipoSaldo } from '../transaccion.entity';

export class CreateTransaccionDto {
  @ApiProperty({
    example: 1,
    description: 'ID del usuario que emite los puntos',
  })
  @IsInt()
  @IsNotEmpty()
  emisorId: number;

  @ApiProperty({
    example: 2,
    description: 'ID del usuario que recibe los puntos',
  })
  @IsInt()
  @IsNotEmpty()
  receptorId: number;

  @ApiProperty({
    example: 50,
    description: 'Cantidad de puntos a transferir',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  @IsNotEmpty()
  cantidad: number;

  @ApiProperty({
    example: 'Reconocimiento por cumplimiento de metas trimestrales',
    description: 'Motivo de la transacción',
  })
  @IsString()
  @IsNotEmpty()
  motivo: string;

  @ApiProperty({
    description: 'Tipo de saldo al que se sumarán los puntos en el receptor',
    enum: TipoSaldo,
    example: TipoSaldo.MERITO,
    examples: {
      asignar: {
        summary: 'Puntos de asignación',
        description: 'Los puntos se suman al saldoAsignar del receptor',
        value: 'ASIGNAR'
      },
      merito: {
        summary: 'Puntos de mérito',
        description: 'Los puntos se suman al saldoMeritos del receptor',
        value: 'MERITO'
      }
    }
  })
  @IsEnum(TipoSaldo)
  @IsNotEmpty()
  tipoSaldo: TipoSaldo;
}


