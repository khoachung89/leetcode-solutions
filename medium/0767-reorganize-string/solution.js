/**
 * @param {string} s
 * @return {string}
 */
function reorganizeString(s) {
  const n = s.length;
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) || 0) + 1);
  let top = s[0];
  for (const [c, k] of count) if (k > count.get(top)) top = c;
  if (count.get(top) > Math.floor((n + 1) / 2)) return ""; // the commonest letter cannot be kept apart
  // Fill the even slots 0, 2, 4, ... first, then the odd ones, starting with the
  // commonest letter: copies of one letter then never land next to each other.
  const res = new Array(n);
  let i = 0;
  const letters = [top, ...[...count.keys()].filter((c) => c !== top)];
  for (const c of letters) {
    for (let k = 0; k < count.get(c); k++) {
      if (i >= n) i = 1;
      res[i] = c;
      i += 2;
    }
  }
  return res.join("");
}

module.exports = { reorganizeString };
