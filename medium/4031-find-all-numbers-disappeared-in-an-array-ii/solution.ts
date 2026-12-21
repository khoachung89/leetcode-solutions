export function findDisappearedNumbers(nums: number[], lower: number, upper: number): number[][] {
  const present = new Uint8Array(upper + 2);
  for (const x of nums) if (x <= upper) present[x] = 1;
  const result: number[][] = [];
  let x = lower;
  while (x <= upper) {
    if (present[x]) {
      x++;
      continue;
    }
    const begin = x;
    while (x <= upper && !present[x]) x++;
    result.push([begin, x - 1]);
  }
  return result;
}
