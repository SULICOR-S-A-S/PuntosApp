import { ApiProperty } from '@nestjs/swagger';

export class CreateTransaccionDto {
  @ApiProperty({ 
    example: '2024-01-15T10:30:00Z', 
    description: 'Fecha y hora de la transacción',
    required: true,
    type: 'string',
    format: 'date-time'
  })
  fecha: Date;

  @ApiProperty({ 
    example: 25, 
    description: 'Cantidad de puntos de la transacción',
    required: true,
    minimum: 1
  })
  cantidad: number;

  @ApiProperty({ 
    example: 'MÉRITO', 
    description: 'Tipo de transacción (MÉRITO, ASIGNACIÓN, GASTO)',
    required: true,
    enum: ['MÉRITO', 'ASIGNACIÓN', 'GASTO']
  })
  tipo: 'MÉRITO' | 'ASIGNACIÓN' | 'GASTO';

  @ApiProperty({ 
    example: 'REGISTRADA', 
    description: 'Estado de la transacción (REGISTRADA, REVERSADA)',
    required: true,
    enum: ['REGISTRADA', 'REVERSADA']
  })
  estado: 'REGISTRADA' | 'REVERSADA';

  @ApiProperty({ 
    example: 1, 
    description: 'ID del usuario emisor (opcional)',
    required: false
  })
  emisorId?: number | null;

  @ApiProperty({ 
    example: 2, 
    description: 'ID del usuario receptor (opcional)',
    required: false
  })
  receptorId?: number | null;
}


