export function numSubmatrixSumTarget(matrix: number[][], target: number): number {
  const rows = matrix.length;
  const cols = matrix[0].length;
  let count = 0;
  // Fix the top and bottom rows; squash the band between them into one
  // array of column sums, then count subarrays of it summing to target
  // with prefix sums and a hash map (as in "subarray sum equals k").
  for (let top = 0; top < rows; top++) {
    const colSum: number[] = new Array(cols).fill(0);
    for (let bottom = top; bottom < rows; bottom++) {
      const row = matrix[bottom];
      for (let c = 0; c < cols; c++) colSum[c] += row[c];
      const seen = new Map<number, number>([[0, 1]]); // prefix sum -> how many times seen
      let prefix = 0;
      for (const v of colSum) {
        prefix += v;
        count += seen.get(prefix - target) ?? 0;
        seen.set(prefix, (seen.get(prefix) ?? 0) + 1);
      }
    }
  }
  return count;
}
