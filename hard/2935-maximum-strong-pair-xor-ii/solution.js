/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumStrongPairXor = function (nums) {
  const HIGH = 19; // values are below 2^20
  // Binary trie in flat arrays; cnt counts how many window values pass through a node.
  const zero = [0], one = [0], cnt = [0];
  const update = (v, d) => {
    let node = 0;
    for (let b = HIGH; b >= 0; b--) {
      const arr = ((v >> b) & 1) ? one : zero;
      if (arr[node] === 0) {
        arr[node] = zero.length;
        zero.push(0); one.push(0); cnt.push(0);
      }
      node = arr[node];
      cnt[node] += d;
    }
  };
  const bestXor = (v) => {
    let node = 0, res = 0;
    for (let b = HIGH; b >= 0; b--) {
      const bit = (v >> b) & 1;
      const want = bit ? zero[node] : one[node];
      if (want !== 0 && cnt[want] > 0) {
        res |= 1 << b;
        node = want;
      } else {
        node = bit ? one[node] : zero[node];
      }
    }
    return res;
  };
  const a = [...nums].sort((x, y) => x - y);
  let best = 0, left = 0;
  for (const y of a) {
    update(y, 1);
    // x pairs strongly with a larger y exactly when 2 * x >= y.
    while (2 * a[left] < y) {
      update(a[left], -1);
      left++;
    }
    best = Math.max(best, bestXor(y));
  }
  return best;
};

module.exports = { maximumStrongPairXor };
