export function kthSmallest(mat: number[][], k: number): number {
  // sums = the k smallest sums of one pick per row, over the rows merged so far.
  let sums: number[] = [0];
  for (const row of mat) {
    const next: number[] = [];
    for (const s of sums) for (const x of row) next.push(s + x);
    next.sort((a, b) => a - b);
    sums = next.slice(0, k);
  }
  return sums[k - 1];
}
