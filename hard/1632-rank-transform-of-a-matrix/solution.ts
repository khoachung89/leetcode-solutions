export function matrixRankTransform(matrix: number[][]): number[][] {
  const m = matrix.length, n = matrix[0].length;
  const byValue = new Map<number, [number, number][]>();
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++) {
      const v = matrix[r][c];
      if (!byValue.has(v)) byValue.set(v, []);
      byValue.get(v)!.push([r, c]);
    }

  const rowMax: number[] = new Array(m).fill(0); // largest rank already placed in each row
  const colMax: number[] = new Array(n).fill(0); // largest rank already placed in each column
  const answer: number[][] = Array.from({ length: m }, () => new Array(n).fill(0));
  const parent: number[] = new Array(m + n).fill(0).map((_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  const values = [...byValue.keys()].sort((a, b) => a - b);
  for (const value of values) {
    const cells = byValue.get(value)!;
    // Union-find over row nodes 0..m-1 and column nodes m..m+n-1, for this value only.
    for (const [r, c] of cells) {
      const a = find(r), b = find(m + c);
      if (a !== b) parent[a] = b;
    }
    // Each group of linked cells shares one rank: 1 + the largest rank seen in any of its rows/columns.
    const groupRank = new Map<number, number>();
    for (const [r, c] of cells) {
      const root = find(r);
      groupRank.set(root, Math.max(groupRank.get(root) ?? 0, rowMax[r], colMax[c]));
    }
    for (const [r, c] of cells) answer[r][c] = groupRank.get(find(r))! + 1;
    for (const [r, c] of cells) {
      rowMax[r] = colMax[c] = answer[r][c];
      parent[r] = r; // reset the touched nodes for the next value
      parent[m + c] = m + c;
    }
  }
  return answer;
}
