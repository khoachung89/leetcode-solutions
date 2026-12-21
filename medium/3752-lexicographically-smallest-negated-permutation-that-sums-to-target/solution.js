/**
 * @param {number} n
 * @param {number} target
 * @return {number[]}
 */
var lexSmallestNegatedPerm = function (n, target) {
  const total = (n * (n + 1)) / 2;
  const diff = total - target;
  // Negating a set N changes the sum by -2 * sum(N), so sum(N) must be diff / 2.
  if (diff < 0 || diff > 2 * total || diff % 2 !== 0) return [];
  let rem = diff / 2;
  const negated = new Array(n + 1).fill(false);
  const res = [];
  // Take the largest values first: each step makes the next element as small as possible.
  for (let v = n; v >= 1 && rem > 0; v--) {
    if (v <= rem) {
      negated[v] = true;
      res.push(-v);
      rem -= v;
    }
  }
  for (let v = 1; v <= n; v++) if (!negated[v]) res.push(v);
  return res;
};

module.exports = { lexSmallestNegatedPerm };
