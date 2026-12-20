/**
 * @param {number[]} boxes
 * @return {number}
 */
var removeBoxes = function (boxes) {
  const n = boxes.length;
  // memo[(l * n + r) * n + k]: best score for boxes[l..r] when k extra boxes of
  // colour boxes[l] are glued to the left of l; 0 means "not computed".
  const memo = new Int32Array(n * n * n);
  const best = (l, r, k) => {
    if (l > r) return 0;
    // Absorb a run of equal boxes at the left end into k.
    while (l < r && boxes[l + 1] === boxes[l]) {
      l++;
      k++;
    }
    const key = (l * n + r) * n + k;
    if (memo[key]) return memo[key];
    // Option 1: remove boxes[l] with its k glued boxes now.
    let res = (k + 1) * (k + 1) + best(l + 1, r, 0);
    // Option 2: clear boxes[l+1..m-1] first so boxes[l] joins boxes[m].
    for (let m = l + 2; m <= r; m++) {
      if (boxes[m] === boxes[l] && boxes[m - 1] !== boxes[m]) {
        res = Math.max(res, best(l + 1, m - 1, 0) + best(m, r, k + 1));
      }
    }
    memo[key] = res;
    return res;
  };
  return best(0, n - 1, 0);
};

module.exports = { removeBoxes };
