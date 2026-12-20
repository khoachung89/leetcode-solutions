export function findTheWinner(n: number, k: number): number {
  // Josephus recurrence: winner of i players (0-based) = (winner of i-1 + k) mod i.
  let w = 0;
  for (let i = 2; i <= n; i++) w = (w + k) % i;
  return w + 1;
}
