export interface DailyCalories {
  date: string;
  calories: number;
}

export interface WeightHistory {
  weight: number;
  date: string;
}

export interface Stats {
  bmi: number | null;
  height: number | null;
  weight: number | null;
  targetDietDaily: number | null;
  averageCalories: number;
  dailyCalories: DailyCalories[];
  weightHistory: WeightHistory[];
}