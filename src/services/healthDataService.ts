
import { api } from '@/lib/api';
import type { HealthData, SaveHealthData } from '@/types/healthData';

export async function getHealthData(): Promise<HealthData> {
  const response = await api.get<HealthData>('/health-data');
  return response.data;
}

export async function saveHealthData(
  data: SaveHealthData,
): Promise<{ message: string }> {
  const response = await api.put<{ message: string }>(
    '/health-data',
    data,
  );

  return response.data;
}
