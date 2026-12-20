function binom(n: number, r: number): number {
  let result = 1;
  for (let i = 1; i <= r; i++) result = (result * (n - r + i)) / i;
  return Math.round(result);
}

export function getProbability(balls: number[]): number {
  const k = balls.length;
  const total = balls.reduce((s, b) => s + b, 0);
  const half = total / 2;
  const width = 2 * k + 1;
  // dp[c][d + k]: ways (balls distinguishable) to give box 1 exactly c balls so far,
  // with (distinct colours in box 1) - (distinct colours in box 2) == d.
  // Every count stays below C(48, 24) ~ 3.2e13, so doubles hold them exactly.
  let dp: number[][] = Array.from({ length: half + 1 }, () => new Array<number>(width).fill(0));
  dp[0][k] = 1;
  for (const b of balls) {
    const next: number[][] = Array.from({ length: half + 1 }, () => new Array<number>(width).fill(0));
    for (let c = 0; c <= half; c++) {
      for (let d = 0; d < width; d++) {
        const ways = dp[c][d];
        if (ways === 0) continue;
        for (let x = 0; x <= b && c + x <= half; x++) {
          const delta = (x > 0 ? 1 : 0) - (x < b ? 1 : 0);
          next[c + x][d + delta] += ways * binom(b, x);
        }
      }
    }
    dp = next;
  }
  return dp[half][k] / binom(total, half);
}
