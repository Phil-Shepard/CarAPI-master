import { request } from '@umijs/max';

export interface UserDto {
  id: number;
  login: string;
}

export interface AuthResponse {
  token: string;
  user: UserDto;
}

export interface LoginParams {
  login: string;
  password: string;
}

export async function login(params: LoginParams): Promise<AuthResponse> {
  return request<AuthResponse>('/api/Auth/Login', {
    method: 'POST',
    data: params,
  });
}

export async function register(params: LoginParams): Promise<AuthResponse> {
  return request<AuthResponse>('/api/Auth/Register', {
    method: 'POST',
    data: params,
  });
}

export async function verifyAllUsers(): Promise<void> {
  await request('/api/Auth/VerifyAll', { method: 'POST' });
}
