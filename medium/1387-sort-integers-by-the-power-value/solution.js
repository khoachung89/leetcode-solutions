/**
 * @param {number} lo
 * @param {number} hi
 * @param {number} k
 * @return {number}
 */
var getKth = function (lo, hi, k) {
  const memo = new Map([[1, 0]]);
  const power = (x) => {
    // Walk until a known value, then fill in the path on the way back.
    const path = [];
    while (!memo.has(x)) {
      path.push(x);
      x = x % 2 === 0 ? x / 2 : 3 * x + 1;
    }
    let steps = memo.get(x);
    for (let i = path.length - 1; i >= 0; i--) memo.set(path[i], ++steps);
    return steps;
  };
  const nums = [];
  for (let v = lo; v <= hi; v++) nums.push([power(v), v]);
  nums.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return nums[k - 1][1];
};

module.exports = { getKth };
