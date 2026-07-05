export interface User {
  userId: number;
  name: string;
  lastName?: string;
  email: string;
  phone?: string;
  address?: string;
  role: 'ROLE_ADMIN' | 'ROLE_USER';
  active?: boolean;
}
export interface AuthResponse {
  token: string;
  type: string;
  userId: number;
  name: string;
  email: string;
  role: string;
}
export interface LoginRequest { email: string; password: string; }
export interface RegisterRequest {
  name: string; lastName: string; email: string;
  password: string; phone?: string; address?: string;
}
