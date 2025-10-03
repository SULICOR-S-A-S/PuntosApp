import { useCallback, useEffect, useState } from 'react';
import { AdminActivity, AdminDashboardStats, AdminPaginationParams } from '../types';

interface UseAdminDashboardReturn {
  stats: AdminDashboardStats | null;
  isLoading: boolean;
  error: string | null;
  refreshStats: () => Promise<void>;
  loadRecentActivity: (params?: AdminPaginationParams) => Promise<AdminActivity[]>;
}

export const useAdminDashboard = (): UseAdminDashboardReturn => {
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadStats = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Simulación de datos del dashboard
      const mockStats: AdminDashboardStats = {
        totalUsers: 1250,
        activeUsers: 980,
        totalPointsAwarded: 45000,
        totalPointsRedeemed: 32000,
        pendingRedemptions: 15,
        recentActivity: [
          {
            id: '1',
            type: 'points_awarded',
            description: 'Puntos otorgados a Juan Pérez',
            userId: 'user123',
            userName: 'Juan Pérez',
            timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 min ago
            metadata: { points: 100, reason: 'Venta exitosa' }
          },
          {
            id: '2',
            type: 'user_created',
            description: 'Nuevo usuario registrado',
            userId: 'user124',
            userName: 'María García',
            timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
          },
          {
            id: '3',
            type: 'points_redeemed',
            description: 'Canje de puntos realizado',
            userId: 'user125',
            userName: 'Carlos López',
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
            metadata: { points: 500, reward: 'Descuento 10%' }
          }
        ]
      };

      setStats(mockStats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar estadísticas');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshStats = useCallback(async () => {
    await loadStats();
  }, [loadStats]);

  const loadRecentActivity = useCallback(async (params?: AdminPaginationParams): Promise<AdminActivity[]> => {
    try {
      // Aquí iría la llamada a la API para cargar actividades recientes
      // Por ahora retornamos las actividades del mock
      return stats?.recentActivity || [];
    } catch (err) {
      console.error('Error loading recent activity:', err);
      return [];
    }
  }, [stats]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return {
    stats,
    isLoading,
    error,
    refreshStats,
    loadRecentActivity
  };
};

