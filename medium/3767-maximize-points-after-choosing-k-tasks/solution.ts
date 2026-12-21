export function maxPoints(technique1: number[], technique2: number[], k: number): number {
  // Gain of switching a task from technique 2 to technique 1.
  const gains = technique1.map((a, i) => a - technique2[i]).sort((x, y) => y - x);
  let total = technique2.reduce((s, v) => s + v, 0);
  gains.forEach((g, i) => {
    if (i < k || g > 0) total += g;
  });
  return total;
}
