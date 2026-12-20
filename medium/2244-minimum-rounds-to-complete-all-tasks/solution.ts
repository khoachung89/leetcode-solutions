export function minimumRounds(tasks: number[]): number {
  const count = new Map<number, number>();
  for (const t of tasks) count.set(t, (count.get(t) ?? 0) + 1);
  let rounds = 0;
  for (const c of count.values()) {
    if (c === 1) return -1;
    rounds += Math.floor((c + 2) / 3);
  }
  return rounds;
}
