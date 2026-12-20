export function mergeSimilarItems(items1: number[][], items2: number[][]): number[][] {
  const weight: number[] = new Array(1001).fill(0); // values are in 1..1000
  for (const [value, w] of items1) weight[value] += w;
  for (const [value, w] of items2) weight[value] += w;
  const result: number[][] = [];
  for (let v = 1; v <= 1000; v++) if (weight[v] > 0) result.push([v, weight[v]]);
  return result;
}
