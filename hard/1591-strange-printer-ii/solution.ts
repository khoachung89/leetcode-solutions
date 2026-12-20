export function isPrintable(targetGrid: number[][]): boolean {
  const m = targetGrid.length, n = targetGrid[0].length;
  const box = new Map<number, number[]>(); // colour -> [top, left, bottom, right]
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      const col = targetGrid[r][c];
      const b = box.get(col);
      if (!b) box.set(col, [r, c, r, c]);
      else {
        b[0] = Math.min(b[0], r);
        b[1] = Math.min(b[1], c);
        b[2] = Math.max(b[2], r);
        b[3] = Math.max(b[3], c);
      }
    }
  }
  // edge a -> b: a must be printed before b
  const after = new Map<number, Set<number>>();
  const indeg = new Map<number, number>();
  for (const col of box.keys()) { after.set(col, new Set()); indeg.set(col, 0); }
  for (const [a, [t, l, btm, rt]] of box) {
    for (let r = t; r <= btm; r++) {
      for (let c = l; c <= rt; c++) {
        const b = targetGrid[r][c];
        if (b !== a && !after.get(a)!.has(b)) {
          after.get(a)!.add(b);
          indeg.set(b, indeg.get(b)! + 1);
        }
      }
    }
  }
  // Kahn's algorithm: printable iff no cycle
  const queue: number[] = [];
  for (const [col, d] of indeg) if (d === 0) queue.push(col);
  let done = 0;
  while (queue.length) {
    const a = queue.pop()!;
    done++;
    for (const b of after.get(a)!) {
      indeg.set(b, indeg.get(b)! - 1);
      if (indeg.get(b) === 0) queue.push(b);
    }
  }
  return done === box.size;
}
