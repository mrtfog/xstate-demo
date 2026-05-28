import type { ApiResponse, ApiError } from '../../types/api.types';

const SIMULATE_DELAY = 600;

export function simulateNetworkDelay(ms = SIMULATE_DELAY): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function apiRequest<T>(
  operation: () => Promise<T>
): Promise<ApiResponse<T>> {
  await simulateNetworkDelay();
  const data = await operation();
  return {
    data,
    success: true,
  };
}

export function createApiError(code: string, message: string): ApiError {
  return { code, message };
}
