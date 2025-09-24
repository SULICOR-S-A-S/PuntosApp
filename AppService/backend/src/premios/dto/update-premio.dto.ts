import { PartialType } from '@nestjs/swagger';
import { CreatePremioDto } from './create-premio.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdatePremioDto extends PartialType(CreatePremioDto) {
  @ApiPropertyOptional({ description: 'Habilitar/Deshabilitar premio' })
  @IsBoolean()
  @IsOptional()
  estado?: boolean;
}
