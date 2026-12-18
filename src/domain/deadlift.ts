type DeadliftSet = {
  kg: number;
  reps: number;
  controlled: boolean;
  warmUp?: boolean;
};

export function earnDeadliftMedal(sets: DeadliftSet[], targetKg: number) {
  const qualifyingSets = sets.filter(
    (set) =>
      !set.warmUp && set.controlled && set.kg >= targetKg && set.reps >= 8,
  );
  return qualifyingSets.length >=3;
}
