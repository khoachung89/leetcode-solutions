export function minimumOperations(nums: number[]): number {
  // Two most frequent [value, count] pairs of positions start, start+2, ...
  // padded with a dummy (value 0 never occurs).
  const topTwo = (start: number): [number, number][] => {
    const cnt = new Map<number, number>();
    for (let i = start; i < nums.length; i += 2) cnt.set(nums[i], (cnt.get(nums[i]) ?? 0) + 1);
    let a: [number, number] = [0, 0];
    let b: [number, number] = [0, 0];
    for (const [v, c] of cnt) {
      if (c > a[1]) { b = a; a = [v, c]; }
      else if (c > b[1]) b = [v, c];
    }
    return [a, b];
  };
  const [[e1, ec1], [, ec2]] = topTwo(0);
  const [[o1, oc1], [, oc2]] = topTwo(1);
  const n = nums.length;
  if (e1 !== o1) return n - ec1 - oc1;
  // Same favourite value on both sides: one side must settle for its runner-up.
  return n - Math.max(ec1 + oc2, ec2 + oc1);
}
