/**
 * @param {number[]} forbidden
 * @param {number} a
 * @param {number} b
 * @param {number} x
 * @return {number}
 */
var minimumJumps = function (forbidden, a, b, x) {
  const bad = new Set(forbidden);
  // no shortest path needs to go past this point
  const limit = Math.max(x, ...forbidden) + a + b;
  // seen[back][p]: reached p, with back = 1 if the last jump went backward
  const seen = [new Uint8Array(limit + 1), new Uint8Array(limit + 1)];
  seen[0][0] = 1;
  let q = [[0, 0]];
  let steps = 0;
  while (q.length > 0) {
    const next = [];
    for (const [p, back] of q) {
      if (p === x) return steps;
      const nf = p + a;
      if (nf <= limit && !bad.has(nf) && !seen[0][nf]) {
        seen[0][nf] = 1;
        next.push([nf, 0]);
      }
      const nb = p - b;
      if (back === 0 && nb >= 0 && !bad.has(nb) && !seen[1][nb]) {
        seen[1][nb] = 1;
        next.push([nb, 1]);
      }
    }
    q = next;
    steps++;
  }
  return -1;
};

module.exports = { minimumJumps };
