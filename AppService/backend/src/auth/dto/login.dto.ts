import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ 
    example: 'esteban.prasca@sulicor.com', 
    description: 'Email del usuario',
    required: true,
    format: 'email'
  })
  email: string;

  @ApiProperty({ 
    example: 'MiClaveSegura123', 
    description: 'Contraseña del usuario',
    required: true
  })
  password: string;
}
