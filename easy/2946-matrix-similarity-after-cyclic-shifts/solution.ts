export function areSimilar(mat: number[][], k: number): boolean {
  const n = mat[0].length;
  k %= n;
  for (const row of mat) {
    for (let j = 0; j < n; j++) {
      if (row[j] !== row[(j + k) % n]) return false;
    }
  }
  return true;
}
