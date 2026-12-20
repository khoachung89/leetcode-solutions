export function reconstructQueue(people: number[][]): number[][] {
  // Tallest first; among equal heights, smaller k first.
  const sorted = [...people].sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const queue: number[][] = [];
  for (const p of sorted) queue.splice(p[1], 0, p);
  return queue;
}
