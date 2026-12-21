/**
 * @param {number[]} nums
 * @return {number}
 */
var countStaircase = function (nums) {
  const n = nums.length;
  // Occurrence lists: pos.get(v) holds the indexes of v, idx[i] is i's place in its list.
  const pos = new Map();
  const idx = new Array(n);
  for (let i = 0; i < n; i++) {
    let lst = pos.get(nums[i]);
    if (!lst) {
      lst = [];
      pos.set(nums[i], lst);
    }
    idx[i] = lst.length;
    lst.push(i);
  }
  const nxt = new Array(n).fill(-1); // next index holding the same value
  for (let i = 0; i < n; i++) {
    const lst = pos.get(nums[i]);
    if (idx[i] + 1 < lst.length) nxt[i] = lst[idx[i] + 1];
  }

  // A staircase with k distinct values has length k(k+1)/2, so k <= bigK.
  let bigK = 1;
  while (((bigK + 1) * (bigK + 2)) / 2 <= n) bigK++;

  const INF = n + 1;
  const firsts = []; // first occurrences of the distinct values at or after left, ascending
  let ans = 0;
  for (let left = n - 1; left >= 0; left--) {
    if (nxt[left] !== -1) {
      const at = firsts.indexOf(nxt[left]);
      if (at >= 0) firsts.splice(at, 1);
    }
    firsts.unshift(left);
    if (firsts.length > bigK + 1) firsts.pop();

    let maxLo = -1; // every rank-j value needs its j-th occurrence (from its first) by right
    let minHi = INF; // ... and its (j+1)-th occurrence after right
    for (let k = 1; k <= firsts.length; k++) {
      const right = left + (k * (k + 1)) / 2 - 1;
      if (right >= n) break;
      const p = firsts[k - 1];
      const occ = pos.get(nums[p]);
      const t = idx[p] + k - 1;
      if (t >= occ.length) break; // the rank-k value can never reach k copies
      maxLo = Math.max(maxLo, occ[t]);
      if (t + 1 < occ.length) minHi = Math.min(minHi, occ[t + 1]);
      if (minHi <= right) break; // some value already has too many copies
      if (maxLo <= right && (k === firsts.length || firsts[k] > right)) ans++;
    }
  }
  return ans;
};

module.exports = { countStaircase };
