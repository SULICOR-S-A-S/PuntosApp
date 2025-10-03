# Documentación: Sistema de Validación de Roles y Usuarios

## Resumen de Mejoras Implementadas

Se ha implementado un sistema robusto de validación de roles y usuarios que funciona en múltiples capas de la aplicación para garantizar la seguridad y control de acceso.

## Archivos Modificados

### 1. `src/auth/auth.service.ts`
### 2. `src/auth/jwt.strategy.ts`

## Nuevos Métodos Implementados

### En AuthService

#### `validateUserRole(user: User): Promise<void>` (Privado)
**Propósito**: Valida que el rol del usuario sea válido durante la autenticación.

**Validaciones que realiza**:
- Verifica que el usuario tenga un rol asignado
- Confirma que el rol existe en la base de datos
- Llama a validaciones adicionales de permisos del rol

**Cuándo se ejecuta**:
- Durante el login del usuario
- Durante la validación del token JWT

#### `validateRolePermissions(role: Role): Promise<void>` (Privado)
**Propósito**: Valida los permisos específicos según el tipo de rol.

**Validaciones que realiza**:
- Verifica que el rol esté dentro de los roles válidos: ['ADMIN', 'SUBADMIN', 'JEFE', 'EMPLEADO']
- Realiza validaciones específicas por tipo de rol
- Registra advertencias para configuraciones inusuales

**Lógica por rol**:
- **ADMIN**: Acceso completo sin restricciones
- **SUBADMIN**: Validaciones específicas para subadministradores
- **JEFE**: Verifica permisos de asignación de puntos
- **EMPLEADO**: Acceso limitado, advierte si tiene permisos inusuales

#### `hasRole(user: User, roleName: string): boolean` (Público)
**Propósito**: Verifica si un usuario tiene un rol específico.

**Uso**:
```typescript
const isAdmin = authService.hasRole(user, 'ADMIN');
```

#### `canAssignPoints(user: User): boolean` (Público)
**Propósito**: Verifica si un usuario tiene permisos para asignar puntos.

**Uso**:
```typescript
const canAssign = authService.canAssignPoints(user);
```

#### `getValidRoles(): string[]` (Público)
**Propósito**: Obtiene la lista de roles válidos del sistema.

**Uso**:
```typescript
const validRoles = authService.getValidRoles();
// Retorna: ['ADMIN', 'SUBADMIN', 'JEFE', 'EMPLEADO']
```

## Mejoras en el Flujo de Autenticación

### 1. Login Mejorado
El método `login()` ahora incluye:
- Validación del rol del usuario antes de generar el token
- JWT con información completa del rol:
  ```typescript
  {
    sub: user.id,
    email: user.email,
    roleId: user.role.id,
    roleName: user.role.nombre,
    rolePermissions: {
      permiteAsignar: user.role.permiteAsignar
    }
  }
  ```

### 2. Validación de Token JWT Mejorada
El `JwtStrategy` ahora valida:
- Estructura correcta del payload JWT
- Existencia y validez del usuario
- Coincidencia del rol en el token con el rol actual del usuario
- Consistencia de la información del rol
- Agrega información adicional del token al objeto usuario

## Flujo de Validación Completo

```mermaid
graph TD
    A[Usuario intenta login] --> B[Verificar credenciales]
    B --> C[Validar estado del usuario]
    C --> D[validateUserRole]
    D --> E[validateRolePermissions]
    E --> F[Generar JWT con info completa]
    F --> G[Usuario autenticado]
    
    H[Solicitud con JWT] --> I[JwtStrategy.validate]
    I --> J[Validar estructura del token]
    J --> K[validateUser del AuthService]
    K --> L[validateUserRole]
    L --> M[Verificar consistencia rol-token]
    M --> N[Solicitud autorizada]
```

## Casos de Error Manejados

### Durante el Login:
- `Usuario sin rol asignado`
- `Rol de usuario no válido`
- `Rol no reconocido en el sistema`
- `Tipo de rol no válido`

### Durante la Validación del Token:
- `Token JWT inválido: faltan campos requeridos`
- `Usuario no encontrado o inactivo`
- `El rol del usuario ha cambiado, debe iniciar sesión nuevamente`
- `La información del rol ha cambiado, debe iniciar sesión nuevamente`

## Beneficios de Seguridad

1. **Validación en Tiempo Real**: Cada solicitud verifica que el rol del usuario siga siendo válido
2. **Detección de Cambios**: Si se modifica el rol de un usuario, los tokens existentes se invalidan
3. **Información Rica en JWT**: El token incluye permisos específicos para validaciones rápidas
4. **Validación por Capas**: Múltiples puntos de validación garantizan la seguridad
5. **Trazabilidad**: Logs y advertencias para configuraciones inusuales

## Uso Recomendado

### En Controladores:
```typescript
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'SUBADMIN')
export class AdminController {
  // Solo usuarios con roles ADMIN o SUBADMIN pueden acceder
}
```

### En Servicios:
```typescript
@Injectable()
export class SomeService {
  constructor(private authService: AuthService) {}
  
  async someMethod(user: User) {
    if (!this.authService.canAssignPoints(user)) {
      throw new ForbiddenException('No tienes permisos para asignar puntos');
    }
    // Lógica del método
  }
}
```

## Mantenimiento

Para agregar nuevos roles:
1. Actualizar el array `validRoles` en `validateRolePermissions()`
2. Agregar la lógica específica del rol en el switch statement
3. Actualizar `getValidRoles()` para incluir el nuevo rol
4. Crear las migraciones de base de datos correspondientes

Este sistema proporciona una base sólida y extensible para el control de acceso basado en roles en la aplicación.
