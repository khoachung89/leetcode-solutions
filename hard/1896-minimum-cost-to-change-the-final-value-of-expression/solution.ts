type Pair = [number, number]; // [value, minimum cost to flip that value]

export function minOperationsToFlip(expression: string): number {
  const combine = (a: Pair, op: string, b: Pair): Pair => {
    const [v1, c1] = a, [v2, c2] = b;
    if (op === '&') {
      if (v1 === 1 && v2 === 1) return [1, Math.min(c1, c2)];
      if (v1 === 0 && v2 === 0) return [0, Math.min(c1, c2) + 1];
      return [0, 1];
    }
    if (v1 === 0 && v2 === 0) return [0, Math.min(c1, c2)];
    if (v1 === 1 && v2 === 1) return [1, Math.min(c1, c2) + 1];
    return [1, 1];
  };
  const saved: [Pair | null, string][] = []; // [cur, op] of the enclosing levels
  let cur: Pair | null = null;
  let op = '';
  for (const ch of expression) {
    if (ch === '0' || ch === '1') {
      const operand: Pair = [ch === '1' ? 1 : 0, 1];
      cur = cur === null ? operand : combine(cur, op, operand);
    } else if (ch === '&' || ch === '|') {
      op = ch;
    } else if (ch === '(') {
      saved.push([cur, op]);
      cur = null;
      op = '';
    } else { // ')'
      const operand = cur as Pair;
      [cur, op] = saved.pop()!;
      cur = cur === null ? operand : combine(cur, op, operand);
    }
  }
  return (cur as Pair)[1];
}
