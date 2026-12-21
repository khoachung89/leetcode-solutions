export function findMirrorException(nums: number[]): number {
  const present = new Set(nums);
  const reverse = (x: number): number => {
    let r = 0;
    for (; x > 0; x = Math.floor(x / 10)) r = r * 10 + (x % 10);
    return r;
  };
  for (const x of present) {
    if (!present.has(reverse(x))) return x;
  }
  return -1;
}
