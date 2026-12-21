export function shadowPairs(nums: number[]): number {
  const n = nums.length;
  // nextSmaller[i]: first index after i holding a strictly smaller value (n if none)
  const nextSmaller: number[] = new Array(n).fill(n);
  const stack: number[] = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && nums[stack[stack.length - 1]] > nums[i]) nextSmaller[stack.pop()!] = i;
    stack.push(i);
  }
  // rankInValue[i]: how many earlier indices hold the same value; positions: value -> indices
  const positions = new Map<number, number[]>();
  const rankInValue: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    if (!positions.has(nums[i])) positions.set(nums[i], []);
    const list = positions.get(nums[i])!;
    rankInValue[i] = list.length;
    list.push(i);
  }
  const lowerBound = (arr: number[], x: number): number => {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let total = 0;
  for (let i = 0; i < n; i++) {
    const stop = nextSmaller[i];
    // every index strictly between i and stop holds a value >= nums[i];
    // the valid partners are those holding a strictly larger value
    const equal = lowerBound(positions.get(nums[i])!, stop) - rankInValue[i] - 1;
    total += stop - i - 1 - equal;
  }
  return total;
}
