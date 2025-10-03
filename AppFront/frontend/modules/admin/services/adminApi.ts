import { AdminActivity, AdminApiResponse, AdminDashboardStats, AdminPaginationResponse, AdminUser } from '../types';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.puntosapp.com';

class AdminApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<AdminApiResponse<T>> {
    try {
      const url = `${API_BASE_URL}/admin${endpoint}`;
      
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.getAuthToken()}`,
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error en la petición');
      }

      return {
        success: true,
        data: data.data || data,
        message: data.message,
        timestamp: new Date(),
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
        timestamp: new Date(),
      };
    }
  }

  private getAuthToken(): string {
    // Aquí iría la lógica para obtener el token de autenticación
    // Por ahora retornamos un string vacío
    return '';
  }

  // Autenticación
  async login(email: string, password: string): Promise<AdminApiResponse<{ user: AdminUser; token: string }>> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async logout(): Promise<AdminApiResponse> {
    return this.request('/auth/logout', {
      method: 'POST',
    });
  }

  async refreshToken(): Promise<AdminApiResponse<{ token: string }>> {
    return this.request('/auth/refresh', {
      method: 'POST',
    });
  }

  // Dashboard
  async getDashboardStats(): Promise<AdminApiResponse<AdminDashboardStats>> {
    return this.request('/dashboard/stats');
  }

  async getRecentActivity(params?: {
    page?: number;
    limit?: number;
  }): Promise<AdminApiResponse<AdminPaginationResponse<AdminActivity>>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    
    const endpoint = queryParams.toString() 
      ? `/dashboard/activity?${queryParams.toString()}`
      : '/dashboard/activity';
    
    return this.request(endpoint);
  }

  // Gestión de usuarios
  async getUsers(params?: {
    page?: number;
    limit?: number;
    search?: string;
    role?: string;
  }): Promise<AdminApiResponse<AdminPaginationResponse<AdminUser>>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);
    if (params?.role) queryParams.append('role', params.role);
    
    const endpoint = queryParams.toString() 
      ? `/users?${queryParams.toString()}`
      : '/users';
    
    return this.request(endpoint);
  }

  async getUserById(id: string): Promise<AdminApiResponse<AdminUser>> {
    return this.request(`/users/${id}`);
  }

  async createUser(userData: Partial<AdminUser>): Promise<AdminApiResponse<AdminUser>> {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async updateUser(id: string, userData: Partial<AdminUser>): Promise<AdminApiResponse<AdminUser>> {
    return this.request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async deleteUser(id: string): Promise<AdminApiResponse> {
    return this.request(`/users/${id}`, {
      method: 'DELETE',
    });
  }

  // Gestión de puntos
  async awardPoints(userId: string, points: number, reason: string): Promise<AdminApiResponse> {
    return this.request('/points/award', {
      method: 'POST',
      body: JSON.stringify({ userId, points, reason }),
    });
  }

  async redeemPoints(userId: string, points: number, reward: string): Promise<AdminApiResponse> {
    return this.request('/points/redeem', {
      method: 'POST',
      body: JSON.stringify({ userId, points, reward }),
    });
  }

  async getPointsHistory(userId: string, params?: {
    page?: number;
    limit?: number;
  }): Promise<AdminApiResponse<AdminPaginationResponse<any>>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    
    const endpoint = queryParams.toString() 
      ? `/points/history/${userId}?${queryParams.toString()}`
      : `/points/history/${userId}`;
    
    return this.request(endpoint);
  }
}

export const adminApiService = new AdminApiService();

