export function maximumGroups(grades: number[]): number {
  // Sorted groups of sizes 1, 2, ..., k always work; the values never matter.
  const n = grades.length;
  let k = 0;
  while (((k + 1) * (k + 2)) / 2 <= n) k++;
  return k;
}
