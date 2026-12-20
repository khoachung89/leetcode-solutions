/**
 * @param {string} s
 * @param {number[][]} shifts
 * @return {string}
 */
var shiftingLetters = function (s, shifts) {
  const n = s.length;
  const diff = new Array(n + 1).fill(0); // difference array of net shifts
  for (const [start, end, direction] of shifts) {
    const delta = direction === 1 ? 1 : -1;
    diff[start] += delta;
    diff[end + 1] -= delta;
  }
  const out = new Array(n);
  let run = 0;
  for (let i = 0; i < n; i++) {
    run += diff[i]; // net shift applied to position i
    const k = (((s.charCodeAt(i) - 97 + run) % 26) + 26) % 26;
    out[i] = String.fromCharCode(97 + k);
  }
  return out.join("");
};

module.exports = { shiftingLetters };
