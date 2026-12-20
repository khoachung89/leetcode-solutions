export function miceAndCheese(reward1: number[], reward2: number[], k: number): number {
  const n = reward1.length;
  const gains: number[] = new Array(n);
  let total = 0;
  for (let i = 0; i < n; i++) {
    total += reward2[i];
    gains[i] = reward1[i] - reward2[i];
  }
  gains.sort((a, b) => b - a);
  for (let i = 0; i < k; i++) total += gains[i];
  return total;
}
