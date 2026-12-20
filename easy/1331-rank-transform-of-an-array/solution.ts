export function arrayRankTransform(arr: number[]): number[] {
  const distinct = [...new Set(arr)].sort((a, b) => a - b);
  const rank = new Map<number, number>();
  distinct.forEach((v, i) => rank.set(v, i + 1));
  return arr.map((v) => rank.get(v)!);
}
