/**
 * @param {string} text
 * @return {number}
 */
var distinctEchoSubstrings = function (text) {
  const n = text.length;
  // lcp(i, j) = length of the common prefix of text[i:] and text[j:].
  // Row i of the lcp table depends only on row i + 1, so we keep two rows.

  // Pass 1: best[p] = max over q < p of lcp(q, p). A substring starting
  // at p with length m is the first occurrence of its text iff best[p] < m.
  const best = new Int32Array(n);
  let prev = new Int32Array(n + 1);
  let cur = new Int32Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    cur.fill(0);
    const c = text.charCodeAt(i);
    for (let j = i + 1; j < n; j++) {
      if (text.charCodeAt(j) === c) {
        const v = prev[j + 1] + 1;
        cur[j] = v;
        if (v > best[j]) best[j] = v;
      }
    }
    [prev, cur] = [cur, prev];
  }

  // Pass 2: text[i:i+2L] is an echo iff lcp(i, i + L) >= L.
  let count = 0;
  prev = new Int32Array(n + 1);
  cur = new Int32Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    cur.fill(0);
    const c = text.charCodeAt(i);
    for (let j = i + 1; j < n; j++) {
      if (text.charCodeAt(j) === c) cur[j] = prev[j + 1] + 1;
    }
    for (let half = 1; i + 2 * half <= n; half++) {
      if (cur[i + half] >= half && best[i] < 2 * half) count++;
    }
    [prev, cur] = [cur, prev];
  }
  return count;
};

module.exports = { distinctEchoSubstrings };
