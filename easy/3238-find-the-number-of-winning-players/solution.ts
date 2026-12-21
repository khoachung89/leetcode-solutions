export function winningPlayerCount(n: number, pick: number[][]): number {
  const counts: number[][] = Array.from({ length: n }, () => new Array(11).fill(0)); // counts[player][color]
  for (const [player, color] of pick) counts[player][color]++;
  let winners = 0;
  for (let i = 0; i < n; i++) if (Math.max(...counts[i]) > i) winners++;
  return winners;
}
