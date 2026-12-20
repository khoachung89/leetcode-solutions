export function isPathCrossing(path: string): boolean {
  const moves: Record<string, [number, number]> = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] };
  let x = 0, y = 0;
  const seen = new Set<string>(["0,0"]);
  for (const c of path) {
    x += moves[c][0];
    y += moves[c][1];
    const key = `${x},${y}`;
    if (seen.has(key)) return true;
    seen.add(key);
  }
  return false;
}
