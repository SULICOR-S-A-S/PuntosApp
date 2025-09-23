import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNumber, IsPositive } from 'class-validator';

export class CreateBolsaUsuarioDto {
  @ApiProperty({ description: 'ID del usuario', example: 1 })
  @IsInt()
  @IsPositive()
  idusuario: number;

  @ApiProperty({ description: 'Saldo total', example: 1000.50, required: false, default: 0 })
  @IsNumber()
  @IsPositive()
  total: number = 0;
}
