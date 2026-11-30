export type Role = 'USER' | 'ADMIN';

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  userId: string;
  name: string;
  email: string;
  role: Role;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
  totalItems: number;
  totalEstimatedValue: number;
  purchasedItems: number;
  pendingItems: number;
}

export interface UpdateProfileRequest {
  name?: string;
  currentPassword?: string;
  newPassword?: string;
}

export interface AdminStats {
  totalUsers: number;
  totalItems: number;
  totalEstimatedValue: number;
  highPriorityCount: number;
  purchasedCount: number;
  pendingCount: number;
  reservedCount: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
  itemsCount: number;
  totalValue: number;
}
