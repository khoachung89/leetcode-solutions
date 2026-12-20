/**
 * @param {number[]} nums
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
var countPairs = function (nums, low, high) {
  const BITS = 15; // values are below 2^15
  const cap = nums.length * BITS + 1;
  const ch0 = new Int32Array(cap), ch1 = new Int32Array(cap), cnt = new Int32Array(cap);
  let size = 1; // node 0 is the root; 0 also means "no child"

  const insert = (x) => {
    let node = 0;
    for (let b = BITS - 1; b >= 0; b--) {
      const arr = (x >> b) & 1 ? ch1 : ch0;
      if (arr[node] === 0) arr[node] = size++;
      node = arr[node];
      cnt[node]++;
    }
  };

  // how many inserted y have (x ^ y) < limit
  const less = (x, limit) => {
    let node = 0, total = 0;
    for (let b = BITS - 1; b >= 0; b--) {
      const bx = (x >> b) & 1;
      const same = bx ? ch1[node] : ch0[node];
      const other = bx ? ch0[node] : ch1[node];
      if ((limit >> b) & 1) {
        if (same) total += cnt[same];
        node = other;
      } else {
        node = same;
      }
      if (node === 0) break;
    }
    return total;
  };

  let ans = 0;
  for (const x of nums) {
    ans += less(x, high + 1) - less(x, low);
    insert(x);
  }
  return ans;
};

module.exports = { countPairs };
