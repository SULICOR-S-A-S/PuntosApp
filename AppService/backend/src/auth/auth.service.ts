import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';
import { Role } from '../roles/role.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Role)
    private readonly rolesRepository: Repository<Role>,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { nombre, cargo, email, password, estado, roleId } = registerDto;

    // Verificar si el email ya existe
    const existingUser = await this.usersRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('El email ya está registrado');
    }

    // Encriptar la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Obtener el rol para verificar permisos
    const role = await this.rolesRepository.findOne({ where: { id: roleId } });
    if (!role) {
      throw new ConflictException('Rol no encontrado');
    }

    // Crear el usuario
    const user = this.usersRepository.create({
      nombre,
      cargo,
      email,
      password: hashedPassword,
      estado: estado ?? true,
      saldoMeritos: 0, // Siempre inicializar en 0
      saldoAsignar: role.permiteAsignar ? 0 : 0, // Solo si el rol permite asignar
      role: { id: roleId } as any,
    });

    const savedUser = await this.usersRepository.save(user);

    // Generar JWT
    const payload = { 
      sub: savedUser.id, 
      email: savedUser.email, 
      roleId: savedUser.role.id 
    };
    const token = this.jwtService.sign(payload);

    return {
      user: {
        id: savedUser.id,
        nombre: savedUser.nombre,
        cargo: savedUser.cargo,
        email: savedUser.email,
        estado: savedUser.estado,
        saldoMeritos: savedUser.saldoMeritos,
        saldoAsignar: savedUser.saldoAsignar,
        role: savedUser.role,
      },
      token,
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Buscar usuario por email
    const user = await this.usersRepository.findOne({ 
      where: { email },
      relations: ['role']
    });

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // Verificar contraseña
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // Verificar si el usuario está activo
    if (!user.estado) {
      throw new UnauthorizedException('Usuario inactivo');
    }

    // Generar JWT
    const payload = { 
      sub: user.id, 
      email: user.email, 
      roleId: user.role.id 
    };
    const token = this.jwtService.sign(payload);

    return {
      user: {
        id: user.id,
        nombre: user.nombre,
        cargo: user.cargo,
        email: user.email,
        estado: user.estado,
        saldoMeritos: user.saldoMeritos,
        saldoAsignar: user.saldoAsignar,
        role: user.role,
      },
      token,
    };
  }

  async validateUser(payload: any): Promise<User | null> {
    const user = await this.usersRepository.findOne({ 
      where: { id: payload.sub },
      relations: ['role']
    });
    return user;
  }
}
