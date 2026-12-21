export function canBeEqual(s1: string, s2: string): boolean {
  // Swaps with distance 2 only mix positions {0, 2} and {1, 3}.
  const same = (a: string, b: string, c: string, d: string): boolean =>
    (a === c && b === d) || (a === d && b === c);
  return same(s1[0], s1[2], s2[0], s2[2]) && same(s1[1], s1[3], s2[1], s2[3]);
}
