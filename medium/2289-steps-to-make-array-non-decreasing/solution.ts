export function totalSteps(nums: number[]): number {
  // parallel stacks: value, and the step at which it is removed (0 = never)
  const vals: number[] = [];
  const when: number[] = [];
  let answer = 0;
  for (const x of nums) {
    let steps = 0;
    while (vals.length > 0 && vals[vals.length - 1] <= x) {
      steps = Math.max(steps, when.pop()!);
      vals.pop();
    }
    steps = vals.length > 0 ? steps + 1 : 0;
    answer = Math.max(answer, steps);
    vals.push(x);
    when.push(steps);
  }
  return answer;
}
