export function minDominoRotations(tops: number[], bottoms: number[]): number {
  // The common value must appear on the first domino, so only two candidates exist.
  const cost = (target: number): number => {
    let rotTop = 0, rotBottom = 0; // rotations to make the top / bottom row all target
    for (let i = 0; i < tops.length; i++) {
      if (tops[i] !== target && bottoms[i] !== target) return -1;
      if (tops[i] !== target) rotTop++;
      else if (bottoms[i] !== target) rotBottom++;
    }
    return Math.min(rotTop, rotBottom);
  };
  let best = -1;
  for (const cand of [tops[0], bottoms[0]]) {
    const c = cost(cand);
    if (c !== -1 && (best === -1 || c < best)) best = c;
  }
  return best;
}
