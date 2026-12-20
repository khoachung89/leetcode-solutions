export function diffWaysToCompute(expression: string): number[] {
  // Tokenise into numbers and operators: nums[0] op[0] nums[1] op[1] ... nums[k].
  const nums: number[] = [];
  const ops: string[] = [];
  let cur = 0;
  for (const ch of expression) {
    if (ch >= "0" && ch <= "9") cur = cur * 10 + (ch.charCodeAt(0) - 48);
    else {
      nums.push(cur);
      ops.push(ch);
      cur = 0;
    }
  }
  nums.push(cur);

  const memo = new Map<number, number[]>();
  // All values of the sub-expression nums[lo..hi] under every bracketing.
  const solve = (lo: number, hi: number): number[] => {
    if (lo === hi) return [nums[lo]];
    const key = lo * 32 + hi;
    const cached = memo.get(key);
    if (cached) return cached;
    const out: number[] = [];
    for (let k = lo; k < hi; k++) {
      // ops[k] is the last operator applied
      for (const a of solve(lo, k)) {
        for (const b of solve(k + 1, hi)) {
          if (ops[k] === "+") out.push(a + b);
          else if (ops[k] === "-") out.push(a - b);
          else out.push(a * b);
        }
      }
    }
    memo.set(key, out);
    return out;
  };
  return solve(0, nums.length - 1).slice();
}
