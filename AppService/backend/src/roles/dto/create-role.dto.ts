import { ApiProperty } from '@nestjs/swagger';

export class CreateRoleDto {
  @ApiProperty({ 
    example: 'EMPLEADO', 
    description: 'Nombre del rol (ADMIN, SUBADMIN, JEFE, EMPLEADO)',
    required: true,
    enum: ['ADMIN', 'SUBADMIN', 'JEFE', 'EMPLEADO']
  })
  nombre: string;

  @ApiProperty({ 
    example: false, 
    description: 'Indica si este rol puede asignar puntos a otros usuarios',
    required: false,
    default: false
  })
  permiteAsignar?: boolean;
}


