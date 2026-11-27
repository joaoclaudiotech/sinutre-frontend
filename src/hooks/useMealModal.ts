import { useCallback, useState } from 'react';
import type { MealCategory } from '@/types/meal';
import type { Meal } from '@/types/mealSummary';

export function useMealModal() {
  const [open, setOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState<MealCategory | null>(null);

  const [selectedMeal, setSelectedMeal] =
    useState<Meal | null>(null);

  // Abre o modal para cadastrar uma refeição.
  const openWith = useCallback((category: MealCategory) => {
    setSelectedMeal(null);
    setSelectedCategory(category);
    setOpen(true);
  }, []);

  // Abre o modal para editar uma refeição existente.
  const openForEdit = useCallback((meal: Meal) => {
    setSelectedCategory(null);
    setSelectedMeal(meal);
    setOpen(true);
  }, []);

  // Fecha o modal e limpa a seleção.
  const close = useCallback(() => {
    setOpen(false);
    setSelectedCategory(null);
    setSelectedMeal(null);
  }, []);

  return {
    open,
    selectedCategory,
    selectedMeal,
    openWith,
    openForEdit,
    close,
  };
}