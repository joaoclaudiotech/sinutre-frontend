import { api } from '@/lib/api';
import type { Stats } from '@/types/stats';

export async function getStats(): Promise<Stats> {
  const response = await api.get<Stats>('/stats');
  return response.data;
}