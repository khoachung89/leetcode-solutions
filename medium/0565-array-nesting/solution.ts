export function arrayNesting(nums: number[]): number {
  // nums is a permutation, so i -> nums[i] splits the indices into disjoint cycles.
  const visited: boolean[] = new Array(nums.length).fill(false);
  let best = 0;
  for (let start = 0; start < nums.length; start++) {
    let length = 0;
    let i = start;
    while (!visited[i]) {
      visited[i] = true;
      i = nums[i];
      length++;
    }
    if (length > best) best = length;
  }
  return best;
}
