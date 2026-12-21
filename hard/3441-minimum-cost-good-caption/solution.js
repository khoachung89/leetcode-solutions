/**
 * @param {string} caption
 * @return {string}
 */
var minCostGoodCaption = function (caption) {
  const n = caption.length;
  if (n < 3) return "";
  const INF = 1 << 29;
  const s = new Int32Array(n);
  for (let i = 0; i < n; i++) s[i] = caption.charCodeAt(i) - 97;
  // f[i * 26 + c]: min cost to make caption[i..] good when a run of letter c starts at i
  // (the run has length >= 3 and the next run, if any, uses another letter)
  const f = new Int32Array((n + 1) * 26).fill(INF);
  const m1 = new Int32Array(n + 1).fill(INF), m1c = new Int32Array(n + 1).fill(-1), m2 = new Int32Array(n + 1).fill(INF);
  const otherMin = (j, c) => (j === n ? 0 : m1c[j] === c ? m2[j] : m1[j]);
  for (let i = n - 3; i >= 0; i--) {
    const a = s[i], b = s[i + 1], d = s[i + 2];
    for (let c = 0; c < 26; c++) {
      const extend = Math.abs(a - c) + f[(i + 1) * 26 + c]; // the run goes on past i + 2
      const close = Math.abs(a - c) + Math.abs(b - c) + Math.abs(d - c) + otherMin(i + 3, c); // run is i..i+2
      const v = Math.min(extend, close, INF);
      f[i * 26 + c] = v;
      if (v < m1[i]) { m2[i] = m1[i]; m1[i] = v; m1c[i] = c; }
      else if (v < m2[i]) m2[i] = v;
    }
  }
  // rebuild the lexicographically smallest optimal string
  let c = 0;
  for (let x = 1; x < 26; x++) if (f[x] < f[c]) c = x;
  const out = [];
  let i = 0;
  while (i < n) {
    const target = f[i * 26 + c];
    const canExtend = i + 1 <= n - 3 && Math.abs(s[i] - c) + f[(i + 1) * 26 + c] === target;
    const closeCost = Math.abs(s[i] - c) + Math.abs(s[i + 1] - c) + Math.abs(s[i + 2] - c);
    let canClose = false, nextC = -1;
    if (i + 3 === n) {
      canClose = closeCost === target;
    } else {
      const rest = otherMin(i + 3, c);
      if (closeCost + rest === target) {
        canClose = true;
        for (let x = 0; x < 26; x++) if (x !== c && f[(i + 3) * 26 + x] === rest) { nextC = x; break; }
      }
    }
    const letter = String.fromCharCode(97 + c);
    // extending puts c at position i + 3; closing puts nextC there
    if (canClose && (!canExtend || nextC < c)) {
      out.push(letter, letter, letter);
      i += 3;
      c = nextC;
    } else {
      out.push(letter);
      i += 1;
    }
  }
  return out.join("");
};

module.exports = { minCostGoodCaption };
