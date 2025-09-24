import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsPositive, IsString, Length, Min } from 'class-validator';
import { TipoMovimientoStock } from '../premio-stock-movimiento.entity';

export class AjusteStockDto {
  @ApiProperty({ enum: TipoMovimientoStock })
  @IsEnum(TipoMovimientoStock)
  tipo: TipoMovimientoStock;

  @ApiProperty({ minimum: 1 })
  @IsInt()
  @IsPositive()
  @Min(1)
  cantidad: number;

  @ApiProperty({ maxLength: 300 })
  @IsString()
  @IsNotEmpty()
  @Length(1, 300)
  motivo: string;

  @ApiProperty({ required: false, description: 'Usuario que realiza el ajuste' })
  @IsOptional()
  usuarioId?: number;
}
