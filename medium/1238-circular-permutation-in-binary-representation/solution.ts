export function circularPermutation(n: number, start: number): number[] {
  // The reflected Gray code i ^ (i >> 1) is a cycle in which neighbours differ in one bit.
  // XOR with start keeps that property (it flips the same bits everywhere) and moves 0 to start.
  const res: number[] = [];
  for (let i = 0; i < 1 << n; i++) res.push(start ^ i ^ (i >> 1));
  return res;
}
