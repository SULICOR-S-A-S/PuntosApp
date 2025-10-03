// Tipos para el sistema de autenticación

export interface User {
  id: string;
  nombre: string;
  cargo: string;
  email: string;
  estado: boolean;
  saldoMeritos: number;
  saldoAsignar: number;
  role: Role;
}

export interface Role {
  id: string;
  nombre: string;
  descripcion?: string;
  permiteAsignar: boolean;
  permisos: string[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

// Tipos para roles específicos del sistema (basados en la base de datos)
export enum UserRole {
  JEFE = 'JEFE',
  EMPLEADO = 'EMPLEADO',
  ADMINISTRADOR = 'Administrador',
  SUB_ADMINISTRADOR = 'SubAdministrador'
}

// Mapeo de roles a rutas de redirección
export const ROLE_ROUTES: Record<UserRole, string> = {
  [UserRole.JEFE]: '/panel-jefe-directo',
  [UserRole.EMPLEADO]: '/gestionar-registros-empleado',
  [UserRole.ADMINISTRADOR]: '/panel-admin',
  [UserRole.SUB_ADMINISTRADOR]: '/panel-sub-admin'
};

// Configuración de la API
export const API_CONFIG = {
  BASE_URL: 'http://localhost:3000',
  ENDPOINTS: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    VALIDATE_TOKEN: '/auth/validate'
  }
} as const;
