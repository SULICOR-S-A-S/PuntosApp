import { ApiProperty } from '@nestjs/swagger';

export class UpdateSaldoDto {
  @ApiProperty({ 
    example: 'ASIGNACIÓN', 
    description: 'Tipo de saldo (MÉRITO o ASIGNACIÓN)',
    required: false,
    enum: ['MÉRITO', 'ASIGNACIÓN']
  })
  tipo?: 'MÉRITO' | 'ASIGNACIÓN';

  @ApiProperty({ 
    example: 75, 
    description: 'Cantidad de puntos del saldo',
    required: false,
    minimum: 1
  })
  cantidad?: number;

  @ApiProperty({ 
    example: 2, 
    description: 'ID del usuario propietario del saldo',
    required: false
  })
  userId?: number;
}


