export function colorTheArray(n: number, queries: number[][]): number[] {
  const colors = new Array<number>(n).fill(0);
  let same = 0; // adjacent pairs with equal non-zero colors
  const ans: number[] = [];
  for (const [i, c] of queries) {
    const old = colors[i];
    for (const j of [i - 1, i + 1]) {
      if (j < 0 || j >= n) continue;
      if (old !== 0 && colors[j] === old) same--;
      if (colors[j] === c) same++;
    }
    colors[i] = c;
    ans.push(same);
  }
  return ans;
}
