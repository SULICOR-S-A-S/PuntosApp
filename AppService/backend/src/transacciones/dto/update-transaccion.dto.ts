import { ApiProperty } from '@nestjs/swagger';

export class UpdateTransaccionDto {
  @ApiProperty({ 
    example: '2024-01-16T14:45:00Z', 
    description: 'Fecha y hora de la transacción',
    required: false,
    type: 'string',
    format: 'date-time'
  })
  fecha?: Date;

  @ApiProperty({ 
    example: 30, 
    description: 'Cantidad de puntos de la transacción',
    required: false,
    minimum: 1
  })
  cantidad?: number;

  @ApiProperty({ 
    example: 'GASTO', 
    description: 'Tipo de transacción (MÉRITO, ASIGNACIÓN, GASTO)',
    required: false,
    enum: ['MÉRITO', 'ASIGNACIÓN', 'GASTO']
  })
  tipo?: 'MÉRITO' | 'ASIGNACIÓN' | 'GASTO';

  @ApiProperty({ 
    example: 'REVERSADA', 
    description: 'Estado de la transacción (REGISTRADA, REVERSADA)',
    required: false,
    enum: ['REGISTRADA', 'REVERSADA']
  })
  estado?: 'REGISTRADA' | 'REVERSADA';

  @ApiProperty({ 
    example: 'Corrección por error en cálculo inicial', 
    description: 'Motivo o razón de la transacción',
    required: false,
    maxLength: 500
  })
  motivo?: string;

  @ApiProperty({ 
    example: 3, 
    description: 'ID del usuario emisor (opcional)',
    required: false
  })
  emisorId?: number | null;

  @ApiProperty({ 
    example: 4, 
    description: 'ID del usuario receptor (opcional)',
    required: false
  })
  receptorId?: number | null;
}


