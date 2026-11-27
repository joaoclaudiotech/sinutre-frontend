
import { api } from '@/lib/api';

export interface MealInput {
  type: string;
  eatTime: string;
  description?: string;
  items: {
    foodId: number;
    grams: number;
  }[];
}

export async function createMeal(meal: MealInput) {
  return api.post('/meals', meal);
}

export async function updateMeal(
  id: number,
  meal: MealInput,
) {
  return api.put(`/meals/${id}`, meal);
}

export async function deleteMeal(id: number) {
  return api.delete(`/meals/${id}`);
}
