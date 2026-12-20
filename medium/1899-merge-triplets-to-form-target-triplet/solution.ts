export function mergeTriplets(triplets: number[][], target: number[]): boolean {
  const found = [false, false, false];
  for (const t of triplets) {
    // a triplet that exceeds the target anywhere can never be used
    if (t[0] > target[0] || t[1] > target[1] || t[2] > target[2]) continue;
    for (let i = 0; i < 3; i++) {
      if (t[i] === target[i]) found[i] = true;
    }
  }
  return found[0] && found[1] && found[2];
}
