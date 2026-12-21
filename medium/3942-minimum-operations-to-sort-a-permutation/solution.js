/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const n = nums.length;
  if (n === 1) return 0;
  const mod = (x) => ((x % n) + n) % n;
  // both operations keep the cyclic order (or its mirror), so only
  // rotations of 0..n-1, increasing or decreasing, can ever be sorted
  let inc = true, dec = true;
  for (let i = 0; i < n; i++) {
    const nx = nums[(i + 1) % n];
    if (nx !== mod(nums[i] + 1)) inc = false;
    if (nx !== mod(nums[i] - 1)) dec = false;
  }
  if (!inc && !dec) return -1;
  // BFS over the 2n states (direction, first element); id = d * n + s
  const dist = new Int32Array(2 * n).fill(-1);
  const start = (inc ? 0 : 1) * n + nums[0];
  dist[start] = 0;
  const queue = [start];
  for (let h = 0; h < queue.length; h++) {
    const id = queue[h], d = Math.floor(id / n), s = id % n;
    if (s === 0 && (d === 0 || n === 2)) return dist[id]; // for n = 2 both directions read [0, 1]
    const nxt = d === 0
      ? [0 * n + mod(s + 1), 1 * n + mod(s - 1)] // rotate left, reverse
      : [1 * n + mod(s - 1), 0 * n + mod(s + 1)];
    for (const t of nxt) {
      if (dist[t] === -1) {
        dist[t] = dist[id] + 1;
        queue.push(t);
      }
    }
  }
  return -1;
};

module.exports = { minOperations };
