/**
 * @param {number} n
 * @param {number[]} sums
 * @return {number[]}
 */
var recoverArray = function (n, sums) {
  let cur = [...sums].sort((a, b) => a - b);
  const ans = [];
  for (let round = 0; round < n; round++) {
    const d = cur[1] - cur[0]; // |x| for some element x: the gap between the two smallest sums
    const without = [];
    const withX = [];
    const pending = new Map();
    for (const s of cur) {
      // pair each sum s with s + d, smallest first
      const p = pending.get(s) || 0;
      if (p > 0) {
        pending.set(s, p - 1);
        withX.push(s);
      } else {
        without.push(s);
        pending.set(s + d, (pending.get(s + d) || 0) + 1);
      }
    }
    // the half holding 0 (the empty subset) is the subset sums of the other elements
    if (without.includes(0)) {
      ans.push(d);
      cur = without;
    } else {
      ans.push(-d);
      cur = withX;
    }
  }
  return ans;
};

module.exports = { recoverArray };
