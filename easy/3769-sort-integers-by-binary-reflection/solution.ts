export function sortByReflection(nums: number[]): number[] {
  const reflect = (x: number): number => {
    let r = 0;
    while (x > 0) {
      r = r * 2 + (x & 1);
      x >>>= 1;
    }
    return r;
  };
  return nums
    .map((x): [number, number] => [reflect(x), x])
    .sort((p, q) => p[0] - q[0] || p[1] - q[1])
    .map((p) => p[1]);
}
