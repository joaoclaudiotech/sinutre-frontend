
import { useState, useMemo, useEffect } from 'react';
import type { FoodItem, MealState, MealCategory } from '@/types/meal';
import type { Meal as MealSummary } from '@/types/mealSummary';
import { MealItemForm } from './MealItemForm';
import { MealItemsTable } from './MealItemsTable';
import { MealMacrosSummary } from './MealMacrosSummary';
import { MealMetadataForm } from './MealMetadataForm';
import { MEAL_CATEGORY_BY_ID } from '@/constants/mealCategories';
import { createMeal, updateMeal } from '@/services/mealService';

function getLocalDateTime(value?: string) {
  const date = value ? new Date(value) : new Date();

  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());

  return date.toISOString().slice(0, 16);
}

interface AddMealModalProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  typeMeal: MealCategory | null;
  onMealCreated: () => Promise<void>;
  mealToEdit?: MealSummary | null;
}

export function AddMealModal({
  open,
  typeMeal,
  onClose,
  onMealCreated,
  mealToEdit,
}: AddMealModalProps) {
  const [meal, setMeal] = useState<MealState>({
    description: '',
    type: '',
    eatTime: getLocalDateTime(),
  });

  const [items, setItems] = useState<FoodItem[]>([]);

  useEffect(() => {
    if (!open) return;

    if (mealToEdit) {
      setMeal({
        description: mealToEdit.name ?? '',
        type: mealToEdit.type,
        eatTime: getLocalDateTime(mealToEdit.eatTime),
      });

      setItems(
        mealToEdit.items.map((item) => ({
          id: item.foodId,
          foodId: item.foodId,
          name: item.food.name,
          grams: item.foodG,
          calories: item.calories,
          carbs: item.carbs,
          protein: item.protein,
          fat: item.fat,
        })),
      );

      return;
    }

    setMeal({
      description: '',
      type: typeMeal ?? '',
      eatTime: getLocalDateTime(),
    });

    setItems([]);
  }, [open, mealToEdit, typeMeal]);

  const macros = useMemo(
    () =>
      items.reduce(
        (acc, item) => {
          acc.carbs += item.carbs;
          acc.proteins += item.protein;
          acc.fats += item.fat;
          acc.calories += item.calories;
          return acc;
        },
        { carbs: 0, proteins: 0, fats: 0, calories: 0, caloriesGoal: 0 },
      ),
    [items],
  );

  if (!open || (!typeMeal && !mealToEdit)) return null;

  function handleAddItem(item: FoodItem) {
    setItems((current) => {
      const existing = current.find(
        (currentItem) => currentItem.foodId === item.foodId,
      );

      if (!existing) {
        return [...current, item];
      }

      const updatedGrams = existing.grams + item.grams;

      const updatedItem: FoodItem = {
        ...existing,
        grams: updatedGrams,
        calories: existing.calories + item.calories,
        carbs: existing.carbs + item.carbs,
        protein: existing.protein + item.protein,
        fat: existing.fat + item.fat,
      };

      return current.map((currentItem) =>
        currentItem.foodId === item.foodId
          ? updatedItem
          : currentItem,
      );
    });
  }

  function handleRemoveItem(item: FoodItem) {
    setItems((current) =>
      current.filter((currentItem) => currentItem.id !== item.id),
    );
  }

  async function handleSaveMeal() {
    if (!meal.type) {
      alert('Selecione uma categoria válida para a refeição.');
      return;
    }

    if (
      !meal.eatTime ||
      Number.isNaN(new Date(meal.eatTime).getTime())
    ) {
      alert('Informe uma data e horário válidos para a refeição.');
      return;
    }

    if (items.length === 0) {
      alert('Adicione pelo menos um alimento à refeição.');
      return;
    }

    try {
      const mealData = {
        ...meal,
        items: items.map((item) => ({
          foodId: item.foodId,
          grams: item.grams,
        })),
      };

      if (mealToEdit) {
        await updateMeal(mealToEdit.id, mealData);
      } else {
        await createMeal(mealData);
      }

      await onMealCreated();

      setItems([]);
      setMeal({
        description: '',
        type: '',
        eatTime: getLocalDateTime(),
      });

      onClose();
    } catch (error) {
      console.error('Erro ao salvar refeição:', error);

      alert(
        mealToEdit
          ? 'Não foi possível editar a refeição. Verifique os dados e tente novamente.'
          : 'Não foi possível salvar a refeição. Verifique os dados e tente novamente.',
      );
    }
  }

  const category = mealToEdit
    ? MEAL_CATEGORY_BY_ID[mealToEdit.type]
    : typeMeal
      ? MEAL_CATEGORY_BY_ID[typeMeal]
      : null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-5xl">
        <h3 className="font-bold text-xl mb-6">
          {mealToEdit
            ? 'Editar refeição'
            : `Adicionar ${category?.label ?? 'refeição'}`}
        </h3>

        <MealMetadataForm
          meal={meal}
          setMeal={setMeal}
          allowCategoryEdit={Boolean(mealToEdit)}
        />

        <MealItemForm onAdd={handleAddItem} />

        <MealItemsTable
          items={items}
          onRemove={handleRemoveItem}
        />

        <MealMacrosSummary macros={macros} />

        <div className="modal-action">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSaveMeal}
          >
            {mealToEdit ? 'Salvar alterações' : 'Salvar refeição'}
          </button>
        </div>
      </div>

      <div className="modal-backdrop" onClick={onClose}>
        <button type="button">Fechar</button>
      </div>
    </div>
  );
}
