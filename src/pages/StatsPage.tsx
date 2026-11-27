
import { useEffect, useState } from 'react';
import { SimpleHeader } from '@/components/layout/SimpleHeader';
import { getStats } from '@/services/statsService';
import type { Stats } from '@/types/stats';

function getBmiClassification(bmi: number) {
  if (bmi < 18.5) return 'Abaixo do peso';
  if (bmi < 25) return 'Peso normal';
  if (bmi < 30) return 'Sobrepeso';
  return 'Obesidade';
}

function formatDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);

  return new Date(year, month - 1, day).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
  });
}

export function StatsPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await getStats();
        setStats(data);
      } catch {
        setError('Não foi possível carregar suas estatísticas.');
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full py-16">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="w-full max-w-[1200px] mx-auto">
        <SimpleHeader
          title="Progresso"
          subtitle="Acompanhe sua evolução nutricional."
        />
        <p className="text-error mt-6">{error}</p>
      </div>
    );
  }

  const maxCalories = Math.max(
    stats.targetDietDaily ?? 0,
    ...stats.dailyCalories.map((day) => day.calories),
    1,
  );

  const caloriesDifference =
    stats.targetDietDaily !== null
      ? stats.averageCalories - stats.targetDietDaily
      : null;

  return (
    <div className="w-full max-w-[1200px] mx-auto mb-8">
      <SimpleHeader
        title="Progresso"
        subtitle="Acompanhe sua evolução nutricional."
      />

      {/* Indicadores principais */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {/* IMC */}
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Índice de Massa Corporal
            </p>

            <h2 className="text-3xl font-bold">
              {stats.bmi !== null ? stats.bmi.toFixed(1) : '--'}
            </h2>

            <p className="text-sm text-base-content/70">
              {stats.bmi !== null
                ? getBmiClassification(stats.bmi)
                : 'Cadastre sua altura e peso'}
            </p>
          </div>
        </div>

        {/* Meta diária */}
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Meta diária
            </p>

            <h2 className="text-3xl font-bold">
              {stats.targetDietDaily !== null
                ? `${stats.targetDietDaily.toLocaleString('pt-BR')} kcal`
                : '--'}
            </h2>

            <p className="text-sm text-base-content/70">
              Objetivo de consumo diário
            </p>
          </div>
        </div>

        {/* Média calórica */}
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <p className="text-sm text-base-content/60">
              Média calórica
            </p>

            <h2 className="text-3xl font-bold">
              {stats.averageCalories.toLocaleString('pt-BR')} kcal
            </h2>

            <p className="text-sm text-base-content/70">
              Média dos últimos 7 dias
            </p>

            {caloriesDifference !== null ? (
              <p
                className={`text-sm font-medium ${
                  caloriesDifference > 0
                    ? 'text-error'
                    : caloriesDifference < 0
                      ? 'text-success'
                      : 'text-primary'
                }`}
              >
                {caloriesDifference > 0
                  ? `Sua média está ${caloriesDifference.toLocaleString('pt-BR')} kcal acima da meta diária.`
                  : caloriesDifference < 0
                    ? `Sua média está ${Math.abs(caloriesDifference).toLocaleString('pt-BR')} kcal abaixo da meta diária.`
                    : 'Sua média está igual à meta diária.'}
              </p>
            ) : (
              <p className="text-sm text-warning">
                Cadastre sua meta diária em Configurações para comparar seu consumo.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Gráfico de calorias */}
      <div className="card bg-base-100 shadow-sm mt-6">
        <div className="card-body">
          <h2 className="card-title">Consumo de calorias</h2>

          <p className="text-sm text-base-content/60">
            Acompanhe seu consumo diário nos últimos 7 dias.
          </p>

          {stats.targetDietDaily === null && (
            <p className="text-warning text-sm">
              Cadastre sua meta calórica em Configurações para comparar seu consumo.
            </p>
          )}

          <div className="flex items-end justify-around gap-2 h-52 mt-6">
            {stats.dailyCalories.map((day) => {
              const height = (day.calories / maxCalories) * 100;

              return (
                <div
                  key={day.date}
                  className="flex flex-col items-center justify-end gap-2 flex-1 h-full"
                >
                  <span className="text-xs text-base-content/70">
                    {day.calories > 0 ? day.calories : '0'}
                  </span>

                  <div className="flex items-end justify-center w-full flex-1">
                    <div
                      className="w-full max-w-10 rounded-t-md bg-primary transition-all"
                      style={{
                        height: `${Math.max(
                          height,
                          day.calories > 0 ? 3 : 0,
                        )}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs text-base-content/70">
                    {formatDate(day.date)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="w-3 h-3 rounded-sm bg-primary" />
            <span className="text-xs text-base-content/70">
              Calorias consumidas
            </span>
          </div>
        </div>
      </div>

      {/* Evolução do peso */}
      <div className="card bg-base-100 shadow-sm mt-6">
        <div className="card-body">
          <h2 className="card-title">Evolução do peso</h2>

          <p className="text-sm text-base-content/60">
            Histórico dos registros de peso.
          </p>

          {stats.weightHistory.length === 0 ? (
            <p className="text-sm text-base-content/60 py-4">
              Nenhum registro de peso encontrado.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Peso</th>
                  </tr>
                </thead>

                <tbody>
                  {stats.weightHistory.map((entry, index) => (
                    <tr key={`${entry.date}-${index}`}>
                      <td>
                        {new Date(entry.date).toLocaleDateString('pt-BR')}
                      </td>
                      <td>
                        {entry.weight.toLocaleString('pt-BR')} kg
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
