
import type { MacroSummary } from '@/types/meal';
import { MacroStat } from './MacroStat';

interface MacroStatsBarProps {
  summary: MacroSummary;
}

export function MacroStatsBar({ summary }: MacroStatsBarProps) {
  const hasCaloriesGoal = summary.caloriesGoal > 0;

  const exceededGoal =
    hasCaloriesGoal &&
    summary.calories > summary.caloriesGoal;

  const caloriesVariant = !hasCaloriesGoal
    ? 'default'
    : exceededGoal
      ? 'danger'
      : 'highlight';

  const caloriesHint = !hasCaloriesGoal
    ? 'Cadastre sua meta diária'
    : exceededGoal
      ? `Meta excedida em ${Math.round(
          summary.calories - summary.caloriesGoal,
        )} kcal`
      : 'Dentro da meta diária';

  return (
    <section className="stats stats-vertical lg:stats-horizontal shadow-sm w-full bg-base-100">
      <MacroStat
        label="Carboidratos"
        value={summary.carbs}
        unit="g"
      />

      <MacroStat
        label="Proteínas"
        value={summary.proteins}
        unit="g"
      />

      <MacroStat
        label="Gordura"
        value={summary.fats}
        unit="g"
      />

      <MacroStat
        label="Calorias / Meta Diária"
        value={Math.round(summary.calories)}
        unit="kcal"
        variant={caloriesVariant}
        goal={hasCaloriesGoal ? summary.caloriesGoal : undefined}
        hint={caloriesHint}
      />
    </section>
  );
}
