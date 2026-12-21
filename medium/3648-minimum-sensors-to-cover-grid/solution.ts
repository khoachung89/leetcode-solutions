export function minSensors(n: number, m: number, k: number): number {
  const side = 2 * k + 1; // one sensor covers a side x side square
  return Math.ceil(n / side) * Math.ceil(m / side);
}
