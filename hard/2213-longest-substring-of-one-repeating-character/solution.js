/**
 * @param {string} s
 * @param {string} queryCharacters
 * @param {number[]} queryIndices
 * @return {number[]}
 */
var longestRepeating = function (s, queryCharacters, queryIndices) {
  const n = s.length;
  let size = 1;
  while (size < n) size *= 2;
  // Per node: length, longest run touching the left end (pre), the right end (suf),
  // longest run anywhere (best), and the first / last character code (-1 for padding).
  const len = new Int32Array(2 * size);
  const pre = new Int32Array(2 * size);
  const suf = new Int32Array(2 * size);
  const best = new Int32Array(2 * size);
  const first = new Int32Array(2 * size).fill(-1);
  const last = new Int32Array(2 * size).fill(-1);

  const pull = (v) => {
    const a = 2 * v;
    const b = a + 1;
    len[v] = len[a] + len[b];
    first[v] = len[a] ? first[a] : first[b];
    last[v] = len[b] ? last[b] : last[a];
    const join = len[a] > 0 && len[b] > 0 && last[a] === first[b];
    pre[v] = join && pre[a] === len[a] ? pre[a] + pre[b] : pre[a];
    suf[v] = join && suf[b] === len[b] ? suf[b] + suf[a] : suf[b];
    best[v] = Math.max(best[a], best[b], join ? suf[a] + pre[b] : 0);
  };
  const setLeaf = (i, code) => {
    const v = size + i;
    len[v] = pre[v] = suf[v] = best[v] = 1;
    first[v] = last[v] = code;
  };

  for (let i = 0; i < n; i++) setLeaf(i, s.charCodeAt(i));
  for (let v = size - 1; v >= 1; v--) pull(v);

  const answer = [];
  for (let q = 0; q < queryIndices.length; q++) {
    const i = queryIndices[q];
    setLeaf(i, queryCharacters.charCodeAt(q));
    for (let v = (size + i) >> 1; v >= 1; v >>= 1) pull(v);
    answer.push(best[1]);
  }
  return answer;
};

module.exports = { longestRepeating };
