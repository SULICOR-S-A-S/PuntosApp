import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ 
    example: 'Esteban Daniel Prasca', 
    description: 'Nombre completo del usuario',
    required: true 
  })
  nombre: string;

  @ApiProperty({ 
    example: 'Desarrollador Senior', 
    description: 'Cargo o posición del usuario en la empresa',
    required: true 
  })
  cargo: string;

  @ApiProperty({ 
    example: 'esteban.prasca@sulicor.com', 
    description: 'Email único del usuario',
    required: true,
    format: 'email'
  })
  email: string;

  @ApiProperty({ 
    example: 'MiClaveSegura123', 
    description: 'Contraseña del usuario (se encriptará automáticamente)',
    required: true,
    minLength: 6
  })
  password: string;

  @ApiProperty({ 
    example: true, 
    required: false, 
    description: 'Estado activo del usuario (true = activo, false = inactivo)',
    default: true 
  })
  estado?: boolean;

  @ApiProperty({ 
    example: 2, 
    description: 'ID del rol asociado al usuario (1=ADMIN, 2=SUBADMIN, 3=JEFE, 4=EMPLEADO). Los saldos se inicializan automáticamente según los permisos del rol.',
    required: true 
  })
  roleId: number;
}
