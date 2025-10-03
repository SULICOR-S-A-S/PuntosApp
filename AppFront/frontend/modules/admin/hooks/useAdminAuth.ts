import { useCallback, useEffect, useState } from 'react';
import { AdminPermission, AdminRole, AdminUser } from '../types';

interface UseAdminAuthReturn {
  user: AdminUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (permission: AdminPermission) => boolean;
  hasRole: (role: AdminRole) => boolean;
  refreshUser: () => Promise<void>;
}

export const useAdminAuth = (): UseAdminAuthReturn => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Verificar autenticación al cargar
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      setIsLoading(true);
      // Aquí iría la lógica para verificar el token almacenado
      // Por ahora simulamos que no hay usuario autenticado
      setUser(null);
    } catch (error) {
      console.error('Error checking auth status:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      // Aquí iría la llamada a la API de autenticación
      // Por ahora simulamos un login exitoso
      const mockUser: AdminUser = {
        id: '1',
        name: 'Administrador',
        email: email,
        role: AdminRole.ADMIN,
        permissions: [
          AdminPermission.MANAGE_USERS,
          AdminPermission.VIEW_USERS,
          AdminPermission.MANAGE_POINTS,
          AdminPermission.VIEW_POINTS,
          AdminPermission.VIEW_REPORTS
        ],
        createdAt: new Date(),
        updatedAt: new Date(),
        isActive: true
      };

      setUser(mockUser);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = useCallback(() => {
    setUser(null);
    // Aquí iría la lógica para limpiar el token almacenado
  }, []);

  const hasPermission = useCallback((permission: AdminPermission): boolean => {
    if (!user) return false;
    return user.permissions.includes(permission);
  }, [user]);

  const hasRole = useCallback((role: AdminRole): boolean => {
    if (!user) return false;
    return user.role === role;
  }, [user]);

  const refreshUser = async () => {
    if (!user) return;
    
    try {
      // Aquí iría la llamada para actualizar los datos del usuario
      console.log('Refreshing user data...');
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    hasPermission,
    hasRole,
    refreshUser
  };
};

