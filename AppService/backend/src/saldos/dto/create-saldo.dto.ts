import { ApiProperty } from '@nestjs/swagger';

export class CreateSaldoDto {
  @ApiProperty({ 
    example: 'MÉRITO', 
    description: 'Tipo de saldo (MÉRITO o ASIGNACIÓN)',
    required: true,
    enum: ['MÉRITO', 'ASIGNACIÓN']
  })
  tipo: 'MÉRITO' | 'ASIGNACIÓN';

  @ApiProperty({ 
    example: 50, 
    description: 'Cantidad de puntos del saldo',
    required: true,
    minimum: 1
  })
  cantidad: number;

  @ApiProperty({ 
    example: 1, 
    description: 'ID del usuario propietario del saldo',
    required: true
  })
  userId: number;
}


