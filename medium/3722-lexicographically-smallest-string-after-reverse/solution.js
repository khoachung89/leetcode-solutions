/**
 * @param {string} s
 * @return {string}
 */
var lexSmallest = function (s) {
  const n = s.length;
  let best = s;
  for (let k = 1; k <= n; k++) {
    // reverse the first k characters
    let cand = s.slice(0, k).split("").reverse().join("") + s.slice(k);
    if (cand < best) best = cand;
    // reverse the last k characters
    cand = s.slice(0, n - k) + s.slice(n - k).split("").reverse().join("");
    if (cand < best) best = cand;
  }
  return best;
};

module.exports = { lexSmallest };
