export function mirrorReflection(p: number, q: number): number {
  // Unfold the reflections into a grid of mirrored rooms. The ray first hits a corner after
  // climbing lcm(p, q): that is p/g room widths and q/g room heights, with g = gcd(p, q).
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const g = gcd(p, q);
  const widths = p / g; // odd: ends on the east wall, even: back on the west wall
  const heights = q / g; // odd: ends at the top, even: at the bottom
  if (widths % 2 === 0) return 2; // west wall, top corner
  return heights % 2 === 1 ? 1 : 0;
}
