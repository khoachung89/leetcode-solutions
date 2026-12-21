/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var minDifference = function (n, k) {
  let best = [];
  let bestDiff = n + 1;
  const cur = [];
  // factors are chosen in non-decreasing order, each at least `low`
  const go = (rem, parts, low) => {
    if (parts === 1) {
      if (rem >= low) {
        const smallest = cur.length ? cur[0] : rem;
        if (rem - smallest < bestDiff) {
          bestDiff = rem - smallest;
          best = [...cur, rem];
        }
      }
      return;
    }
    for (let f = low; f ** parts <= rem; f++) {
      if (rem % f === 0) {
        cur.push(f);
        go(rem / f, parts - 1, f);
        cur.pop();
      }
    }
  };
  go(n, k, 1);
  return best;
};

module.exports = { minDifference };
