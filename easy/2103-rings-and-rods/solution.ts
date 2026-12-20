export function countPoints(rings: string): number {
  const bit: Record<string, number> = { R: 1, G: 2, B: 4 };
  const masks: number[] = new Array(10).fill(0); // colours seen on each rod, one bit per colour
  for (let i = 0; i < rings.length; i += 2) {
    masks[rings.charCodeAt(i + 1) - 48] |= bit[rings[i]];
  }
  return masks.filter((m) => m === 7).length;
}
