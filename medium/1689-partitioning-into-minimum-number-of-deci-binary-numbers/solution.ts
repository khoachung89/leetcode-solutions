export function minPartitions(n: string): number {
  let best = 0;
  for (let i = 0; i < n.length; i++) {
    const d = n.charCodeAt(i) - 48;
    if (d > best) best = d;
    if (best === 9) break;
  }
  return best;
}
