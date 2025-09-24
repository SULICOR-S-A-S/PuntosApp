import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNotEmpty, IsOptional, IsPositive, IsString, Length, Min } from 'class-validator';

export class CreatePremioDto {
  @ApiProperty({ maxLength: 150 })
  @IsString()
  @IsNotEmpty()
  @Length(1, 150)
  nombre: string;

  @ApiProperty({ maxLength: 50, required: false })
  @IsString()
  @IsOptional()
  @Length(1, 50)
  codigo?: string;

  @ApiProperty({ maxLength: 500, required: false })
  @IsString()
  @IsOptional()
  @Length(1, 500)
  descripcion?: string;

  @ApiProperty({ description: 'Costo en méritos para canjear', minimum: 1 })
  @IsInt()
  @IsPositive()
  @Min(1)
  costoMeritos: number;

  @ApiProperty({ required: false, minimum: 0 })
  @IsInt()
  @IsOptional()
  @Min(0)
  stockInicial?: number;

  @ApiProperty({ required: false, default: true })
  @IsBoolean()
  @IsOptional()
  estado?: boolean;
}
