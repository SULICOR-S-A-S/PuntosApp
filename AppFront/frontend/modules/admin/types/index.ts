// Tipos base para el módulo administrador

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  permissions: AdminPermission[];
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export enum AdminRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  MANAGER = 'manager',
  VIEWER = 'viewer'
}

export enum AdminPermission {
  // Gestión de usuarios
  MANAGE_USERS = 'manage_users',
  VIEW_USERS = 'view_users',
  CREATE_USERS = 'create_users',
  EDIT_USERS = 'edit_users',
  DELETE_USERS = 'delete_users',
  
  // Gestión de puntos
  MANAGE_POINTS = 'manage_points',
  VIEW_POINTS = 'view_points',
  AWARD_POINTS = 'award_points',
  REDEEM_POINTS = 'redeem_points',
  
  // Reportes y analytics
  VIEW_REPORTS = 'view_reports',
  EXPORT_DATA = 'export_data',
  
  // Configuración del sistema
  MANAGE_SETTINGS = 'manage_settings',
  VIEW_LOGS = 'view_logs'
}

export interface AdminDashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalPointsAwarded: number;
  totalPointsRedeemed: number;
  pendingRedemptions: number;
  recentActivity: AdminActivity[];
}

export interface AdminActivity {
  id: string;
  type: 'user_created' | 'points_awarded' | 'points_redeemed' | 'user_updated' | 'system_event';
  description: string;
  userId?: string;
  userName?: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface AdminSettings {
  pointsPerDollar: number;
  maxPointsPerTransaction: number;
  redemptionThreshold: number;
  systemMaintenanceMode: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
}

export interface AdminApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: Date;
}

export interface AdminPaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  filters?: Record<string, any>;
}

export interface AdminPaginationResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

