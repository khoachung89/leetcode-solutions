export function elevatorRequests(n: number, requests: number[]): number {
  let total = 0, floor = 0;
  for (const r of requests) {
    total += Math.abs(r - floor);
    floor = r;
  }
  return total;
}
