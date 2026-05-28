import type { ApiResponse } from '../types/api.types';
import type { LoginCredentials, User } from '../types/auth.types';
import { apiRequest } from './http';

const MOCK_USER: User = {
  id: 'USR-001',
  email: 'admin@finaer.com',
  name: 'Administrador Finaer',
  role: 'admin',
};

export async function signIn(
  credentials: LoginCredentials
): Promise<ApiResponse<User>> {
  return apiRequest(async () => {
    if (credentials.email === 'admin@finaer.com' && credentials.password === 'finaer2024') {
      return MOCK_USER;
    }
    throw new Error('Credenciales inválidas');
  });
}

export async function signOut(): Promise<ApiResponse<void>> {
  return apiRequest(async () => {
    return undefined;
  });
}
