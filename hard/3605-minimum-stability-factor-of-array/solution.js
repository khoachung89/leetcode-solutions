/**
 * @param {number[]} nums
 * @param {number} maxC
 * @return {number}
 */
var minStable = function (nums, maxC) {
  const n = nums.length;
  const gcd = (a, b) => {
    while (b) [a, b] = [b, a % b];
    return a;
  };
  // sparse table: table[k][i] = gcd of nums[i .. i + 2^k - 1]
  const table = [nums.slice()];
  for (let k = 1; 1 << k <= n; k++) {
    const prev = table[k - 1];
    const half = 1 << (k - 1);
    const row = new Array(n - (1 << k) + 1);
    for (let i = 0; i < row.length; i++) row[i] = gcd(prev[i], prev[i + half]);
    table.push(row);
  }

  // Greedy stabbing: every window of `length` with gcd >= 2 must hold a
  // changed element; change the window's last element to 1.
  const changesNeeded = (length) => {
    const lv = 31 - Math.clz32(length);
    const row = table[lv];
    const span = 1 << lv;
    let last = -1;
    let cnt = 0;
    for (let r = length - 1; r < n; r++) {
      const l = r - length + 1;
      if (l > last && gcd(row[l], row[r - span + 1]) >= 2) {
        cnt++;
        last = r;
        if (cnt > maxC) break;
      }
    }
    return cnt;
  };

  // smallest answer L such that all windows of length L + 1 can be broken
  let lo = 0, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (changesNeeded(mid + 1) <= maxC) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minStable };
