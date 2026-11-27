
export interface HealthData {
  height: number | null;
  weight: number | null;
  targetDietDaily: number | null;
  levelActivity: string | null;
}

export interface SaveHealthData {
  height: number;
  weight: number;
  targetDietDaily: number;
  levelActivity: string;
}

export const LEVEL_ACTIVITY_OPTIONS = [
  { value: 'SEDENTARIO', label: 'Sedentário' },
  { value: 'LEVEMENTE_ATIVO', label: 'Levemente ativo' },
  { value: 'MODERADAMENTE_ATIVO', label: 'Moderadamente ativo' },
  { value: 'MUITO_ATIVO', label: 'Muito ativo' },
  { value: 'EXTREMAMENTE_ATIVO', label: 'Extremamente ativo' },
];
