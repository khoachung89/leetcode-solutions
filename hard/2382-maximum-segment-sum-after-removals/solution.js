/**
 * @param {number[]} nums
 * @param {number[]} removeQueries
 * @return {number[]}
 */
var maximumSegmentSum = function (nums, removeQueries) {
  const n = nums.length;
  const parent = Array.from({ length: n }, (_, i) => i);
  const segSum = new Array(n).fill(0); // sum of the segment whose root is i
  const active = new Array(n).fill(false); // has position i been put back yet?
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]]; // path halving
      x = parent[x];
    }
    return x;
  };
  const union = (a, b) => {
    const ra = find(a), rb = find(b);
    parent[rb] = ra;
    segSum[ra] += segSum[rb];
    return ra;
  };
  const answer = new Array(n).fill(0);
  let best = 0;
  // Undo the removals from last to first.
  for (let i = n - 1; i >= 0; i--) {
    answer[i] = best;
    const p = removeQueries[i];
    active[p] = true;
    segSum[p] = nums[p];
    let root = p;
    if (p > 0 && active[p - 1]) root = union(p - 1, root);
    if (p + 1 < n && active[p + 1]) root = union(root, p + 1);
    best = Math.max(best, segSum[find(root)]);
  }
  return answer;
};

module.exports = { maximumSegmentSum };
