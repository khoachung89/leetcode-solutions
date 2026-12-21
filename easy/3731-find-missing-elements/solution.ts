export function findMissingElements(nums: number[]): number[] {
  const present = new Set(nums);
  const lo = Math.min(...nums), hi = Math.max(...nums);
  const res: number[] = [];
  for (let x = lo; x <= hi; x++) if (!present.has(x)) res.push(x);
  return res;
}
