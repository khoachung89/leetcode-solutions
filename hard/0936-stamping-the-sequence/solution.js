/**
 * @param {string} stamp
 * @param {string} target
 * @return {number[]}
 */
var movesToStamp = function (stamp, target) {
  // Work backwards: the last stamp leaves a window that equals stamp exactly. Turning its
  // letters into wildcards ('?') may make more windows match, and so on. If every letter
  // can be erased, the erasing order reversed is a valid stamping order.
  const m = stamp.length;
  const n = target.length;
  const w = n - m + 1; // number of windows
  // todo[i]: letters of window i that still differ from stamp and are not erased yet
  const todo = new Array(w).fill(0);
  for (let i = 0; i < w; i++) for (let k = 0; k < m; k++) if (target[i + k] !== stamp[k]) todo[i]++;
  const erased = new Array(n).fill(false);
  const queue = [];
  const moves = [];
  const take = (i) => {
    // window i now matches: stamp it last, erase its letters
    moves.push(i);
    for (let p = i; p < i + m; p++) {
      if (!erased[p]) {
        erased[p] = true;
        queue.push(p);
      }
    }
  };
  for (let i = 0; i < w; i++) if (todo[i] === 0) take(i);
  for (let head = 0; head < queue.length; head++) {
    const p = queue[head];
    // every window covering p that had a mismatch at p loses that mismatch
    for (let i = Math.max(0, p - m + 1); i <= Math.min(w - 1, p); i++) {
      if (target[p] !== stamp[p - i] && --todo[i] === 0) take(i);
    }
  }
  return erased.every(Boolean) ? moves.reverse() : [];
};

module.exports = { movesToStamp };
