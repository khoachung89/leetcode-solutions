export function triangleType(nums: number[]): string {
  const [a, b, c] = [...nums].sort((p, q) => p - q);
  if (a + b <= c) return "none"; // the two short sides cannot reach around the long one
  if (a === c) return "equilateral";
  if (a === b || b === c) return "isosceles";
  return "scalene";
}
