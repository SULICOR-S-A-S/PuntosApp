import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { TipoTransaccion } from '../transaccion.entity';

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
    description: 'Tipo de transacción',
    enum: TipoTransaccion,
    example: TipoTransaccion.MERITO,
  })
  @IsEnum(TipoTransaccion)
  @IsNotEmpty()
  tipo: TipoTransaccion;
}


