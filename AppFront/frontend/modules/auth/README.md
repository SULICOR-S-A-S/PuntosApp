# Módulo de Autenticación

Este módulo proporciona un sistema completo de autenticación para la aplicación PuntosApp, incluyendo login, manejo de tokens, redirección basada en roles y persistencia de sesión.

## Características

- ✅ Login con email y contraseña
- ✅ Integración con backend NestJS
- ✅ Manejo de tokens JWT
- ✅ Persistencia de sesión con AsyncStorage
- ✅ Redirección automática basada en roles
- ✅ Manejo de errores elegante
- ✅ Estados de carga
- ✅ Contexto global de autenticación

## Estructura

```
modules/auth/
├── types/
│   └── index.ts              # Tipos TypeScript
├── services/
│   └── authApi.ts            # Servicio de API
├── hooks/
│   ├── useAuth.ts            # Hook principal de autenticación
│   └── useRoleNavigation.ts  # Hook para navegación por roles
├── context/
│   └── AuthContext.tsx       # Contexto React
└── index.ts                  # Exportaciones
```

## Uso

### 1. Configuración del Provider

El `AuthProvider` debe envolver toda la aplicación:

```tsx
import { AuthProvider } from '@/modules/auth';

export default function RootLayout() {
  return (
    <AuthProvider>
      {/* Tu aplicación */}
    </AuthProvider>
  );
}
```

### 2. Uso en Componentes

```tsx
import { useAuthContext } from '@/modules/auth';

function LoginComponent() {
  const { login, isAuthenticated, user, error, isLoading } = useAuthContext();

  const handleLogin = async () => {
    try {
      await login({ email: 'user@example.com', password: 'password' });
      // El usuario será redirigido automáticamente según su rol
    } catch (error) {
      console.error('Error de login:', error);
    }
  };

  if (isAuthenticated) {
    return <Text>Bienvenido, {user?.nombre}!</Text>;
  }

  return (
    <View>
      {/* Formulario de login */}
    </View>
  );
}
```

### 3. Navegación por Roles

```tsx
import { useRoleNavigation } from '@/modules/auth';

function SomeComponent() {
  const { navigateByRole, navigateToUserDashboard } = useRoleNavigation();

  const handleRoleNavigation = () => {
    navigateByRole('Administrador'); // Navega al panel de admin
    // o
    navigateToUserDashboard(); // Navega según el rol del usuario actual
  };
}
```

## Configuración del Backend

El módulo está configurado para trabajar con el backend en `http://localhost:3000` y el endpoint `/auth/login`.

### Estructura de Respuesta Esperada

```typescript
{
  user: {
    id: string;
    nombre: string;
    cargo: string;
    email: string;
    estado: boolean;
    saldoMeritos: number;
    saldoAsignar: number;
    role: {
      id: string;
      nombre: string;
      descripcion?: string;
      permiteAsignar: boolean;
      permisos: string[];
    };
  };
  token: string;
}
```

## Roles Soportados

- `JEFE` → `/panel-jefe-directo`
- `EMPLEADO` → `/gestionar-registros-empleado`
- `Administrador` → `/panel-admin`
- `SubAdministrador` → `/panel-sub-admin`

## Manejo de Errores

El sistema incluye manejo automático de errores con:

- Mensajes de error elegantes
- Auto-dismiss de errores después de 5 segundos
- Estados de carga durante las operaciones
- Validación de campos requeridos

## Persistencia

La sesión se mantiene automáticamente usando AsyncStorage:

- Token JWT se guarda de forma segura
- Datos del usuario se persisten
- Recuperación automática al reiniciar la app
- Logout limpia todos los datos almacenados
