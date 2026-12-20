export function interchangeableRectangles(rectangles: number[][]): number {
  const gcd = (a: number, b: number): number => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const seen = new Map<number, number>(); // reduced ratio key -> count so far
  let pairs = 0;
  for (const [w, h] of rectangles) {
    const g = gcd(w, h);
    const key = (w / g) * 200001 + h / g; // sides are at most 10^5
    const c = seen.get(key) ?? 0;
    pairs += c;
    seen.set(key, c + 1);
  }
  return pairs;
}
