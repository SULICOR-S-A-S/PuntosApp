import { useRouter } from 'expo-router';
import { useAuthContext } from '../context/AuthContext';
import { ROLE_ROUTES, UserRole } from '../types';

export const useRoleNavigation = () => {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthContext();

  const navigateByRole = (roleName: string) => {
    const role = Object.values(UserRole).find(r => r === roleName);
    const route = role ? ROLE_ROUTES[role] : '/';
    router.replace(route as any);
  };

  const navigateToUserDashboard = () => {
    if (isAuthenticated && user) {
      navigateByRole(user.role.nombre);
    }
  };

  const getRoleRoute = (roleName: string): string => {
    const role = Object.values(UserRole).find(r => r === roleName);
    return role ? ROLE_ROUTES[role] : '/';
  };

  return {
    navigateByRole,
    navigateToUserDashboard,
    getRoleRoute,
  };
};
