export function maxProfitAssignment(difficulty: number[], profit: number[], worker: number[]): number {
  const jobs = difficulty.map((d, i) => [d, profit[i]]).sort((a, b) => a[0] - b[0]);
  const workers = [...worker].sort((a, b) => a - b);
  let total = 0;
  let best = 0; // best profit among jobs easy enough for the current worker
  let j = 0;
  for (const ability of workers) {
    // Workers come in increasing ability, so the pointer only moves forward.
    while (j < jobs.length && jobs[j][0] <= ability) {
      best = Math.max(best, jobs[j][1]);
      j++;
    }
    total += best;
  }
  return total;
}
