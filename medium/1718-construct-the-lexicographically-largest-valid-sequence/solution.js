/**
 * @param {number} n
 * @return {number[]}
 */
var constructDistancedSequence = function (n) {
  const size = 2 * n - 1;
  const res = new Array(size).fill(0);
  const used = new Array(n + 1).fill(false);

  const place = (i) => {
    while (i < size && res[i]) i++; // skip cells already filled by an earlier number's second copy
    if (i === size) return true;
    for (let v = n; v >= 1; v--) {
      // largest first gives the lexicographically largest result
      if (used[v]) continue;
      const j = v > 1 ? i + v : i;
      if (j >= size || res[j]) continue;
      used[v] = true;
      res[i] = res[j] = v;
      if (place(i + 1)) return true;
      used[v] = false;
      res[i] = res[j] = 0;
    }
    return false;
  };

  place(0);
  return res;
};

module.exports = { constructDistancedSequence };
