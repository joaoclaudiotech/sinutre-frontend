
import { useEffect, useState } from 'react';
import { SimpleHeader } from '@/components/layout/SimpleHeader';
import {
  getHealthData,
  saveHealthData,
} from '@/services/healthDataService';
import {
  LEVEL_ACTIVITY_OPTIONS,
  type HealthData,
} from '@/types/healthData';

export function SettingsPage() {
  const [form, setForm] = useState({
    height: '',
    weight: '',
    targetDietDaily: '',
    levelActivity: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const data: HealthData = await getHealthData();

        setForm({
          height: data.height?.toString() ?? '',
          weight: data.weight?.toString() ?? '',
          targetDietDaily: data.targetDietDaily?.toString() ?? '',
          levelActivity: data.levelActivity ?? '',
        });
      } catch {
        setError('Não foi possível carregar seus dados.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  function handleChange(
    field: keyof typeof form,
    value: string,
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError('');
    setMessage('');

    try {
      setSaving(true);

      await saveHealthData({
        height: Number(form.height),
        weight: Number(form.weight),
        targetDietDaily: Number(form.targetDietDaily),
        levelActivity: form.levelActivity,
      });

      setMessage('Dados complementares salvos com sucesso.');
    } catch {
      setError('Não foi possível salvar os dados. Verifique as informações.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Carregando dados...</p>;
  }

  return (
    <div className="w-full max-w-[1200px] mx-auto">
      <SimpleHeader
        title="Configurações"
        subtitle="Gerencie seus dados pessoais e sua meta nutricional."
      />

      <div className="card bg-base-100 shadow-sm mt-6">
        <div className="card-body">
          <h2 className="card-title">Dados complementares</h2>

          <p className="text-sm text-base-content/70">
            Informe seus dados para acompanhar sua evolução nutricional.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div>
              <label className="label" htmlFor="height">
                Altura (metros)
              </label>
              <input
                id="height"
                type="number"
                className="input input-bordered w-full"
                placeholder="Ex.: 1.75"
                min="0.5"
                max="2.5"
                step="0.01"
                value={form.height}
                onChange={(e) => handleChange('height', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label" htmlFor="weight">
                Peso (kg)
              </label>
              <input
                id="weight"
                type="number"
                className="input input-bordered w-full"
                placeholder="Ex.: 70"
                min="0.1"
                max="500"
                step="0.1"
                value={form.weight}
                onChange={(e) => handleChange('weight', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label" htmlFor="targetDietDaily">
                Meta diária de calorias (kcal)
              </label>
              <input
                id="targetDietDaily"
                type="number"
                className="input input-bordered w-full"
                placeholder="Ex.: 2200"
                min="1"
                step="1"
                value={form.targetDietDaily}
                onChange={(e) => handleChange('targetDietDaily', e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label" htmlFor="levelActivity">
                Nível de atividade física
              </label>
              <select
                id="levelActivity"
                className="select select-bordered w-full"
                value={form.levelActivity}
                onChange={(e) => handleChange('levelActivity', e.target.value)}
                required
              >
                <option value="" disabled>
                  Selecione seu nível de atividade
                </option>

                {LEVEL_ACTIVITY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p className="text-error text-sm">{error}</p>
            )}

            {message && (
              <p className="text-success text-sm">{message}</p>
            )}

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={saving}
            >
              {saving ? 'Salvando...' : 'Salvar dados'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
