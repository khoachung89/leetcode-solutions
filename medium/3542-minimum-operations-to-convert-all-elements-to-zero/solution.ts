export function minOperations(nums: number[]): number {
  const stack: number[] = []; // strictly increasing values still "open"
  let ops = 0;
  for (const x of nums) {
    while (stack.length > 0 && stack[stack.length - 1] > x) stack.pop();
    if (x > 0 && (stack.length === 0 || stack[stack.length - 1] < x)) {
      ops++;
      stack.push(x);
    }
  }
  return ops;
}
