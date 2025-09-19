import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
  @ApiProperty({ 
    example: 'María García', 
    description: 'Nombre completo del usuario',
    required: false 
  })
  nombre?: string;

  @ApiProperty({ 
    example: 'Supervisor', 
    description: 'Cargo o posición del usuario en la empresa',
    required: false 
  })
  cargo?: string;

  @ApiProperty({ 
    example: 'maria.garcia@sulicor.com', 
    description: 'Email único del usuario',
    required: false,
    format: 'email'
  })
  email?: string;

  @ApiProperty({ 
    example: 'NuevaClaveSegura456', 
    description: 'Nueva contraseña del usuario (se encriptará automáticamente)',
    required: false,
    minLength: 6
  })
  password?: string;

  @ApiProperty({ 
    example: false, 
    required: false, 
    description: 'Estado activo del usuario (true = activo, false = inactivo)' 
  })
  estado?: boolean;

  @ApiProperty({ 
    example: 100, 
    required: false, 
    description: 'Saldo de méritos del usuario (puntos ganados por desempeño)' 
  })
  saldoMeritos?: number;

  @ApiProperty({ 
    example: 50, 
    required: false, 
    description: 'Saldo para asignar a otros usuarios (solo si el rol permite asignar)' 
  })
  saldoAsignar?: number;

  @ApiProperty({ 
    example: 3, 
    description: 'ID del rol asociado al usuario (1=ADMIN, 2=SUBADMIN, 3=JEFE, 4=EMPLEADO)',
    required: false 
  })
  roleId?: number;
}


