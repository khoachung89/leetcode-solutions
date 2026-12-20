export function splitPainting(segments: number[][]): number[][] {
  const delta = new Map<number, number>(); // point -> change of the colour sum; every endpoint is a boundary
  for (const [start, stop, color] of segments) {
    delta.set(start, (delta.get(start) ?? 0) + color);
    delta.set(stop, (delta.get(stop) ?? 0) - color);
  }
  const points = [...delta.keys()].sort((a, b) => a - b);
  const result: number[][] = [];
  let prev = 0, total = 0;
  for (const point of points) {
    if (total > 0) result.push([prev, point, total]);
    total += delta.get(point)!;
    prev = point;
  }
  return result;
}
