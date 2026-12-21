export function isReachableAtTime(sx: number, sy: number, fx: number, fy: number, t: number): boolean {
  // With diagonal moves the shortest walk takes the Chebyshev distance.
  const d = Math.max(Math.abs(fx - sx), Math.abs(fy - sy));
  // we must move every second; after exactly 1 second we cannot be back
  if (d === 0) return t !== 1;
  return t >= d;
}
