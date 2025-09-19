import { ApiProperty } from '@nestjs/swagger';

export class UpdateRoleDto {
  @ApiProperty({ 
    example: 'JEFE', 
    description: 'Nombre del rol (ADMIN, SUBADMIN, JEFE, EMPLEADO)',
    required: false,
    enum: ['ADMIN', 'SUBADMIN', 'JEFE', 'EMPLEADO']
  })
  nombre?: string;

  @ApiProperty({ 
    example: true, 
    description: 'Indica si este rol puede asignar puntos a otros usuarios',
    required: false
  })
  permiteAsignar?: boolean;
}


