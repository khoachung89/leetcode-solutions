/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {string}
 */
var longestDiverseString = function (a, b, c) {
  // Greedy: at each step write the letter with the most copies left, unless the last
  // two letters are already that letter; then fall back to the next one. Stop when
  // no letter can be written.
  const left = [[a, "a"], [b, "b"], [c, "c"]];
  const out = [];
  for (;;) {
    left.sort((p, q) => q[0] - p[0]);
    let placed = false;
    for (const item of left) {
      if (item[0] === 0) break;
      const n = out.length;
      if (n >= 2 && out[n - 1] === item[1] && out[n - 2] === item[1]) continue;
      out.push(item[1]);
      item[0]--;
      placed = true;
      break;
    }
    if (!placed) return out.join("");
  }
};

module.exports = { longestDiverseString };
