export function maxTotal(value: number[], limit: number[]): number {
  const groups = new Map<number, number[]>();
  for (let i = 0; i < value.length; i++) {
    if (!groups.has(limit[i])) groups.set(limit[i], []);
    groups.get(limit[i])!.push(value[i]);
  }
  let total = 0;
  for (const [lim, vs] of groups) {
    vs.sort((a, b) => b - a);
    for (let i = 0; i < Math.min(lim, vs.length); i++) total += vs[i];
  }
  return total;
}
