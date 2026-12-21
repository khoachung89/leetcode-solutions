export function unmarkedSumArray(nums: number[], queries: number[][]): number[] {
  const n = nums.length;
  // indexes from smallest value to largest, ties by smaller index
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => nums[a] - nums[b] || a - b);
  const marked: boolean[] = new Array(n).fill(false);
  let unmarked = nums.reduce((s, v) => s + v, 0);
  let ptr = 0;
  const answer: number[] = [];
  for (const [index, kk] of queries) {
    let k = kk;
    if (!marked[index]) {
      marked[index] = true;
      unmarked -= nums[index];
    }
    while (k > 0 && ptr < n) {
      const i = order[ptr++];
      if (!marked[i]) { // skip ones a query marked directly
        marked[i] = true;
        unmarked -= nums[i];
        k--;
      }
    }
    answer.push(unmarked);
  }
  return answer;
}
