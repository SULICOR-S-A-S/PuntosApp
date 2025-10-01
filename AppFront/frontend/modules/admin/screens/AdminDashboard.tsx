import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AdminButton } from '../components/AdminButton';
import { AdminCard } from '../components/AdminCard';
import { useAdminAuth } from '../hooks/useAdminAuth';
import { useAdminDashboard } from '../hooks/useAdminDashboard';

export const AdminDashboard: React.FC = () => {
  const { stats, isLoading, error, refreshStats } = useAdminDashboard();
  const { user, logout } = useAdminAuth();

  const handleRefresh = () => {
    refreshStats();
  };

  const handleLogout = () => {
    logout();
  };

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <AdminButton
          title="Reintentar"
          onPress={handleRefresh}
          variant="primary"
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={handleRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          Bienvenido, {user?.name || 'Administrador'}
        </Text>
        <AdminButton
          title="Cerrar Sesión"
          onPress={handleLogout}
          variant="secondary"
          size="small"
        />
      </View>

      <View style={styles.statsGrid}>
        <AdminCard
          title="Total Usuarios"
          value={stats?.totalUsers || 0}
          subtitle="Usuarios registrados"
        />
        
        <AdminCard
          title="Usuarios Activos"
          value={stats?.activeUsers || 0}
          subtitle="Últimos 30 días"
        />
        
        <AdminCard
          title="Puntos Otorgados"
          value={stats?.totalPointsAwarded?.toLocaleString() || '0'}
          subtitle="Total acumulado"
        />
        
        <AdminCard
          title="Puntos Canjeados"
          value={stats?.totalPointsRedeemed?.toLocaleString() || '0'}
          subtitle="Total canjeado"
        />
        
        <AdminCard
          title="Canjes Pendientes"
          value={stats?.pendingRedemptions || 0}
          subtitle="Requieren aprobación"
        />
      </View>

      <View style={styles.actionsSection}>
        <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
        
        <View style={styles.actionButtons}>
          <AdminButton
            title="Gestionar Usuarios"
            onPress={() => console.log('Gestionar usuarios')}
            variant="primary"
            style={styles.actionButton}
          />
          
          <AdminButton
            title="Ver Reportes"
            onPress={() => console.log('Ver reportes')}
            variant="secondary"
            style={styles.actionButton}
          />
          
          <AdminButton
            title="Configuración"
            onPress={() => console.log('Configuración')}
            variant="secondary"
            style={styles.actionButton}
          />
        </View>
      </View>

      <View style={styles.activitySection}>
        <Text style={styles.sectionTitle}>Actividad Reciente</Text>
        
        {stats?.recentActivity?.map((activity) => (
          <View key={activity.id} style={styles.activityItem}>
            <Text style={styles.activityDescription}>
              {activity.description}
            </Text>
            <Text style={styles.activityTime}>
              {new Date(activity.timestamp).toLocaleString()}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
    textAlign: 'center',
    marginBottom: 20,
  },
  statsGrid: {
    padding: 16,
  },
  actionsSection: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    minWidth: 120,
  },
  activitySection: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 8,
  },
  activityItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  activityDescription: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});

