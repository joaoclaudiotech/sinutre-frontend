
import { useState, useEffect, useMemo } from 'react';
import { AddMealCard } from '@/components/cards/AddMealCard';
import { TotalMealsCard } from '@/components/cards/TotalMealsCard';
import { Header } from '@/components/layout/Header';
import { MacroStatsBar } from '@/components/macros/MacroStatsBar';
import { MealFab } from '@/components/meals/MealFab';
import { MealsList } from '@/components/meals/MealsList';
import { MealsTable } from '@/components/meals/MealsTable';
import { AddMealModal } from '@/components/modal/AddMealModal';
import { useAuth } from '@/context/AuthContext';
import type { Meal } from '@/types/mealSummary';
import { api } from '@/lib/api';
import { getHealthData } from '@/services/healthDataService';
import { deleteMeal } from '@/services/mealService';
import { useMealModal } from '@/hooks/useMealModal';

interface DashboardPageProps {
  drawerId: string;
}

export function DashboardPage({ drawerId }: DashboardPageProps) {
  const { user } = useAuth();
  const modal = useMealModal();

  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [caloriesGoal, setCaloriesGoal] = useState(0);

  const [selectedMealForActions, setSelectedMealForActions] =
    useState<Meal | null>(null);

  const [isDeletingMeal, setIsDeletingMeal] = useState(false);

  async function loadMeals() {
    try {
      const response = await api.get('/meals');
      setMeals(response.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMeals();
  }, []);

  useEffect(() => {
    async function loadHealthData() {
      try {
        const data = await getHealthData();
        setCaloriesGoal(data.targetDietDaily ?? 0);
      } catch {
        setCaloriesGoal(0);
      }
    }

    loadHealthData();
  }, []);

  const mealsSummary = useMemo(() => {
    const today = new Date();

    const total = meals.length;

    const todayCount = meals.filter((meal) => {
      const date = new Date(meal.eatTime);

      return (
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    }).length;

    const monthCount = meals.filter((meal) => {
      const date = new Date(meal.eatTime);

      return (
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    }).length;

    return {
      total,
      thisMonth: monthCount,
      today: todayCount,
    };
  }, [meals]);

  const macroSummary = useMemo(() => {
    const today = new Date();

    return meals
      .filter((meal) => {
        const date = new Date(meal.eatTime);

        return (
          date.getDate() === today.getDate() &&
          date.getMonth() === today.getMonth() &&
          date.getFullYear() === today.getFullYear()
        );
      })
      .reduce(
        (acc, meal) => {
          acc.carbs += meal.totals.carbs;
          acc.proteins += meal.totals.proteins;
          acc.fats += meal.totals.fats;
          acc.calories += meal.totals.calories;

          return acc;
        },
        {
          carbs: 0,
          proteins: 0,
          fats: 0,
          calories: 0,
          caloriesGoal,
        },
      );
  }, [meals, caloriesGoal]);

  function handleMealActionClick(meal: Meal) {
    setSelectedMealForActions(meal);
  }

  function handleEditSelectedMeal() {
    if (!selectedMealForActions) return;

    modal.openForEdit(selectedMealForActions);
    setSelectedMealForActions(null);
  }

  async function handleDeleteSelectedMeal() {
    const mealToDelete = selectedMealForActions;

    if (!mealToDelete || isDeletingMeal) return;

    const confirmed = window.confirm(
      `Deseja realmente excluir a refeição "${mealToDelete.name}"?`,
    );

    if (!confirmed) return;

    setIsDeletingMeal(true);

    try {
      await deleteMeal(mealToDelete.id);
    } catch (error) {
      console.error('Erro ao excluir refeição:', error);

      alert(
        'Não foi possível excluir a refeição. Tente novamente.',
      );

      setIsDeletingMeal(false);
      return;
    }

    setIsDeletingMeal(false);
    setSelectedMealForActions(null);

    try {
      await loadMeals();
    } catch (error) {
      console.error('Erro ao atualizar a lista de refeições:', error);
      alert(
        'A refeição foi excluída, mas não foi possível atualizar a lista.',
      );
    }
  }

  if (!user || loading) {
    return (
      <div className="flex items-center justify-center w-full h-full">
        <span className="text-gray-500">Carregando...</span>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto mb-8">
        <Header
          drawerId={drawerId}
          userName={user.name}
          avatarUrl={user.avatarUrl}
        />

        <MacroStatsBar summary={macroSummary} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 items-stretch">
          <TotalMealsCard summary={mealsSummary} />
          <AddMealCard onSelectCategory={modal.openWith} />
        </div>

        <MealsTable
          meals={meals}
          onActionClick={handleMealActionClick}
        />

        <MealsList
          meals={meals}
          onActionClick={handleMealActionClick}
        />
      </div>

      <MealFab onSelectCategory={modal.openWith} />

      {/* Menu de ações da refeição */}
      {selectedMealForActions && (
        <div
          className="modal modal-open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="meal-actions-title"
        >
          <div className="modal-box max-w-md">
            <h3
              id="meal-actions-title"
              className="font-bold text-xl"
            >
              Ações da refeição
            </h3>

            <p className="text-base-content/70 mt-2">
              {selectedMealForActions.name}
            </p>

            <div className="flex flex-col gap-3 mt-6">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleEditSelectedMeal}
                disabled={isDeletingMeal}
              >
                Editar refeição
              </button>

              <button
                type="button"
                className="btn btn-error btn-outline"
                onClick={handleDeleteSelectedMeal}
                disabled={isDeletingMeal}
              >
                {isDeletingMeal
                  ? 'Excluindo...'
                  : 'Excluir refeição'}
              </button>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setSelectedMealForActions(null)}
                disabled={isDeletingMeal}
              >
                Cancelar
              </button>
            </div>
          </div>

          <button
            type="button"
            className="modal-backdrop"
            onClick={() => setSelectedMealForActions(null)}
            disabled={isDeletingMeal}
          >
            Fechar
          </button>
        </div>
      )}

      <AddMealModal
        open={modal.open}
        typeMeal={modal.selectedCategory}
        mealToEdit={modal.selectedMeal}
        onClose={modal.close}
        onSave={modal.close}
        onMealCreated={loadMeals}
      />
    </>
  );
}
