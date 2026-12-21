export function toggleLightBulbs(bulbs: number[]): number[] {
  const on = new Array<boolean>(101).fill(false);
  for (const b of bulbs) on[b] = !on[b];
  const res: number[] = [];
  for (let i = 1; i <= 100; i++) if (on[i]) res.push(i);
  return res;
}
