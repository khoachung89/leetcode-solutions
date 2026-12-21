function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

function score(arr) {
  const m = arr.length;
  const suf = new Array(m + 1).fill(0);
  for (let i = m - 1; i >= 0; i--) suf[i] = gcd(arr[i], suf[i + 1]);
  let cnt = 0;
  let pre = 0;
  for (let i = 0; i < m - 1; i++) {
    pre = gcd(pre, arr[i]);
    if (pre === suf[i + 1]) cnt++;
  }
  return cnt;
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxValidSplits = function (nums) {
  let best = score(nums);
  for (let j = 0; j < nums.length; j++) {
    best = Math.max(best, score(nums.slice(0, j).concat(nums.slice(j + 1))));
  }
  return best;
};

module.exports = { maxValidSplits };
