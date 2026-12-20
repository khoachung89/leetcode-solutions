/**
 * @param {number[]} tasks
 * @param {number[]} workers
 * @param {number} pills
 * @param {number} strength
 * @return {number}
 */
var maxTaskAssign = function (tasks, workers, pills, strength) {
  const ts = [...tasks].sort((a, b) => a - b);
  const ws = [...workers].sort((a, b) => a - b);
  const m = ws.length;
  const queue = new Array(ts.length); // deque stored in an array: [head, tail)

  const can = (k) => {
    // the k easiest tasks against the k strongest workers, weakest of them first
    let head = 0;
    let tail = 0;
    let t = 0;
    let left = pills;
    for (let i = m - k; i < m; i++) {
      const w = ws[i];
      while (t < k && ts[t] <= w + strength) queue[tail++] = ts[t++];
      if (head === tail) return false;
      if (queue[head] <= w) {
        head++; // no pill needed: take the easiest task
      } else {
        if (left === 0) return false;
        left--;
        tail--; // with a pill, take the hardest task we can reach
      }
    }
    return true;
  };

  let lo = 0;
  let hi = Math.min(ts.length, m);
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (can(mid)) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

module.exports = { maxTaskAssign };
