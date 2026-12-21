export function minimumFlips(n: number): number {
  const s = n.toString(2);
  const L = s.length;
  let flips = 0;
  // position i must end up equal to the original s[L-1-i]
  for (let i = 0; i < L; i++) if (s[i] !== s[L - 1 - i]) flips++;
  return flips;
}
