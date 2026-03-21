export type DailyLogInput = {
  water_intake_liters: number;
  sleep_hours: number;
  exercise_minutes: number;
};

export function calculateScore(log: DailyLogInput): number {
  const water = Math.min(log.water_intake_liters / 3, 1) * 30;
  const sleep = Math.min(log.sleep_hours / 8, 1) * 35;
  const exercise = Math.min(log.exercise_minutes / 45, 1) * 35;
  return Math.max(0, Math.min(100, Math.round(water + sleep + exercise)));
}

export function getRecommendations(log: DailyLogInput): string[] {
  const tips: string[] = [];
  if (log.water_intake_liters < 2) tips.push("Increase water intake to at least 2L.");
  if (log.sleep_hours < 7) tips.push("Aim for 7-8 hours of sleep tonight.");
  if (log.exercise_minutes < 30) tips.push("Add a 30-minute walk or light workout.");
  if (tips.length === 0) tips.push("Great job. Keep your healthy routine consistent.");
  return tips;
}
