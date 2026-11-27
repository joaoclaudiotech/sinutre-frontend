
import { useState } from 'react';
import { createFood } from '@/services/foodService';

interface AddFoodModalProps {
  modalId: string;
  onCreated: () => Promise<void> | void;
}

export function AddFoodModal({
  modalId,
  onCreated,
}: AddFoodModalProps) {
  const [name, setName] = useState('');
  const [caloriesPer100g, setCaloriesPer100g] = useState('');
  const [carbsPer100g, setCarbsPer100g] = useState('');
  const [proteinPer100g, setProteinPer100g] = useState('');
  const [fatPer100g, setFatPer100g] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSave() {
    const values = [
      caloriesPer100g,
      carbsPer100g,
      proteinPer100g,
      fatPer100g,
    ];

    if (!name.trim()) {
      setError('Informe o nome do alimento.');
      return;
    }

    if (name.trim().length > 100) {
      setError('O nome deve ter no máximo 100 caracteres.');
      return;
    }

    if (
      values.some(
        (value) =>
          value.trim() === '' ||
          !Number.isFinite(Number(value)) ||
          Number(value) < 0,
      )
    ) {
      setError('Informe valores numéricos válidos e não negativos.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await createFood({
        name: name.trim(),
        caloriesPer100g: Number(caloriesPer100g),
        carbsPer100g: Number(carbsPer100g),
        proteinPer100g: Number(proteinPer100g),
        fatPer100g: Number(fatPer100g),
      });

      setName('');
      setCaloriesPer100g('');
      setCarbsPer100g('');
      setProteinPer100g('');
      setFatPer100g('');

      await onCreated();

      (
        document.getElementById(modalId) as HTMLDialogElement
      )?.close();
    } catch {
      setError('Não foi possível cadastrar o alimento.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <dialog id={modalId} className="modal">
      <div className="modal-box">
        <h3 className="font-bold text-lg">
          Novo alimento
        </h3>

        <div className="space-y-3 mt-4">
          <input
            className="input input-bordered w-full"
            placeholder="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
          />

          {[
            {
              label: 'Calorias por 100g',
              value: caloriesPer100g,
              setter: setCaloriesPer100g,
            },
            {
              label: 'Carboidratos por 100g',
              value: carbsPer100g,
              setter: setCarbsPer100g,
            },
            {
              label: 'Proteínas por 100g',
              value: proteinPer100g,
              setter: setProteinPer100g,
            },
            {
              label: 'Gorduras por 100g',
              value: fatPer100g,
              setter: setFatPer100g,
            },
          ].map((field) => (
            <input
              key={field.label}
              type="number"
              min="0"
              step="any"
              className="input input-bordered w-full"
              placeholder={field.label}
              value={field.value}
              onChange={(e) => field.setter(e.target.value)}
            />
          ))}
        </div>

        {error && (
          <p className="text-error text-sm mt-3">
            {error}
          </p>
        )}

        <div className="modal-action">
          <form method="dialog">
            <button className="btn" disabled={loading}>
              Cancelar
            </button>
          </form>

          <button
            className="btn btn-primary"
            disabled={loading}
            onClick={handleSave}
          >
            {loading ? 'Salvando...' : 'Salvar'}
          </button>
        </div>
      </div>
    </dialog>
  );
}
