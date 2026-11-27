
import { useEffect, useState } from 'react';
import {
  Plus,
  PencilSimple,
  Trash,
} from '@phosphor-icons/react';

import { SimpleHeader } from '@/components/layout/SimpleHeader';
import { AddFoodModal } from '@/components/modal/AddFoodModal';

import {
  getFoods,
  updateFood,
  deleteFood,
} from '@/services/foodService';

import type { Food } from '@/types/food';

const MODAL_ID = 'create-food-modal';

export function DietFoodPage() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingFood, setEditingFood] = useState<Food | null>(null);
  const [saving, setSaving] = useState(false);

  async function loadFoods() {
    try {
      const data = await getFoods();
      setFoods(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFoods();
  }, []);

  async function handleEdit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingFood) return;

    try {
      setSaving(true);

      await updateFood(editingFood.id, {
        name: editingFood.name,
        caloriesPer100g: editingFood.caloriesPer100g,
        carbsPer100g: editingFood.carbsPer100g,
        proteinPer100g: editingFood.proteinPer100g,
        fatPer100g: editingFood.fatPer100g,
      });

      setEditingFood(null);
      await loadFoods();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      'Tem certeza de que deseja excluir este alimento?',
    );

    if (!confirmed) return;

    try {
      await deleteFood(id);
      await loadFoods();
    } catch (error) {
      window.alert(
        error instanceof Error
          ? error.message
          : 'Não foi possível excluir o alimento.',
      );
    }
  }

  return (
    <div className="w-full max-w-[1200px] mx-auto">
      <SimpleHeader
        title="Dieta"
        subtitle="Gerencie seus alimentos"
      />

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="grid gap-4 mt-6">
          {foods.map((food) => (
            <div
              key={food.id}
              className="card bg-base-100 shadow-sm"
            >
              <div className="card-body">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="card-title">
                    {food.name}
                  </h2>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline btn-primary"
                      title="Editar alimento"
                      onClick={() => setEditingFood({ ...food })}
                    >
                      <PencilSimple size={18} />
                    </button>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline btn-error"
                      title="Excluir alimento"
                      onClick={() => handleDelete(food.id)}
                    >
                      <Trash size={18} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  <span>🔥 {food.caloriesPer100g} kcal</span>
                  <span>🌾 {food.carbsPer100g} g</span>
                  <span>💪 {food.proteinPer100g} g</span>
                  <span>🥑 {food.fatPer100g} g</span>
                </div>
              </div>
            </div>
          ))}

          {foods.length === 0 && (
            <p className="text-center text-base-content/60 py-8">
              Nenhum alimento cadastrado.
            </p>
          )}
        </div>
      )}

      <button
        className="btn btn-primary btn-circle btn-lg fixed bottom-6 right-6 shadow-lg z-50"
        onClick={() =>
          (
            document.getElementById(MODAL_ID) as HTMLDialogElement
          )?.showModal()
        }
      >
        <Plus size={24} weight="bold" />
      </button>

      <AddFoodModal
        modalId={MODAL_ID}
        onCreated={loadFoods}
      />

      {editingFood && (
        <dialog className="modal" open>
          <div className="modal-box">
            <h3 className="font-bold text-lg">
              Editar alimento
            </h3>

            <form onSubmit={handleEdit} className="space-y-3 mt-4">
              <input
                className="input input-bordered w-full"
                placeholder="Nome"
                value={editingFood.name}
                onChange={(e) =>
                  setEditingFood({
                    ...editingFood,
                    name: e.target.value,
                  })
                }
                required
                maxLength={100}
              />

              {([
                ['Calorias por 100g', 'caloriesPer100g'],
                ['Carboidratos por 100g', 'carbsPer100g'],
                ['Proteínas por 100g', 'proteinPer100g'],
                ['Gorduras por 100g', 'fatPer100g'],
              ] as const).map(([label, field]) => (
                <input
                  key={field}
                  type="number"
                  min="0"
                  step="any"
                  className="input input-bordered w-full"
                  placeholder={label}
                  value={editingFood[field]}
                  onChange={(e) =>
                    setEditingFood({
                      ...editingFood,
                      [field]: Number(e.target.value),
                    })
                  }
                  required
                />
              ))}

              <div className="modal-action">
                <button
                  type="button"
                  className="btn"
                  onClick={() => setEditingFood(null)}
                  disabled={saving}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? 'Salvando...' : 'Salvar alterações'}
                </button>
              </div>
            </form>
          </div>
        </dialog>
      )}
    </div>
  );
}
