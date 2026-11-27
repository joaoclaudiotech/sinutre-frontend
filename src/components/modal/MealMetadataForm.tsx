
import { MEAL_CATEGORIES } from '@/constants/mealCategories';
import { FormField } from '../forms/FormField';
import { MealState } from '@/types/meal';

interface MealMetadataProp {
  meal: MealState;
  setMeal: React.Dispatch<React.SetStateAction<MealState>>;
  allowCategoryEdit?: boolean;
}

export function MealMetadataForm({
  meal,
  setMeal,
  allowCategoryEdit = false,
}: MealMetadataProp) {
  return (
    <section className="grid lg:grid-cols-3 gap-4 mb-8">
      <FormField
        label="Descrição"
        htmlFor="meal-description"
        className="lg:col-span-1"
      >
        <input
          id="meal-description"
          type="text"
          placeholder="Ex: almoço pós treino"
          className="input input-bordered w-full"
          value={meal.description}
          onChange={(e) =>
            setMeal((current) => ({
              ...current,
              description: e.target.value,
            }))
          }
        />
      </FormField>

      <FormField label="Categoria" htmlFor="meal-category">
        <select
          id="meal-category"
          className="select select-bordered w-full"
          value={meal.type}
          disabled={!allowCategoryEdit}
          onChange={(e) =>
            setMeal((current) => ({
              ...current,
              type: e.target.value,
            }))
          }
        >
          <option disabled value="">
            Selecione categoria
          </option>

          {MEAL_CATEGORIES.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Data e horário" htmlFor="meal-datetime">
        <input
          id="meal-datetime"
          type="datetime-local"
          className="input input-bordered w-full"
          value={meal.eatTime}
          required
          onChange={(e) =>
            setMeal((current) => ({
              ...current,
              eatTime: e.target.value,
            }))
          }
        />
      </FormField>
    </section>
  );
}
