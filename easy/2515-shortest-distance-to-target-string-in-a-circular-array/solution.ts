export function closestTarget(words: string[], target: string, startIndex: number): number {
  const n = words.length;
  let best = -1;
  for (let i = 0; i < n; i++) {
    if (words[i] === target) {
      const gap = Math.abs(i - startIndex);
      const dist = Math.min(gap, n - gap); // go straight or wrap around
      if (best === -1 || dist < best) best = dist;
    }
  }
  return best;
}
