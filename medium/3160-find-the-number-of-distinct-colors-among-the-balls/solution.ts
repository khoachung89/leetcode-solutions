export function queryResults(limit: number, queries: number[][]): number[] {
  const ballColor = new Map<number, number>();
  const colorCount = new Map<number, number>();
  const result: number[] = [];
  for (const [ball, color] of queries) {
    if (ballColor.has(ball)) {
      const old = ballColor.get(ball)!;
      const c = colorCount.get(old)! - 1;
      if (c === 0) colorCount.delete(old);
      else colorCount.set(old, c);
    }
    ballColor.set(ball, color);
    colorCount.set(color, (colorCount.get(color) ?? 0) + 1);
    result.push(colorCount.size);
  }
  return result;
}
