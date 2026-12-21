/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var concatenatedDivisibility = function (nums, k) {
  nums = [...nums].sort((a, b) => a - b);
  const n = nums.length;
  const full = (1 << n) - 1;
  const shift = nums.map((x) => {
    let s = 1 % k; // 10^digits mod k
    for (let d = String(x).length; d > 0; d--) s = (s * 10) % k;
    return s;
  });
  const rem = nums.map((x) => x % k);

  // good[mask * k + r]: the unused numbers can be appended to a prefix with
  // remainder r so that the whole concatenation is divisible by k
  const good = new Uint8Array((full + 1) * k);
  good[full * k + 0] = 1;
  for (let mask = full - 1; mask >= 0; mask--) {
    for (let r = 0; r < k; r++) {
      for (let i = 0; i < n; i++) {
        if ((mask >> i) & 1) continue;
        if (good[(mask | (1 << i)) * k + ((r * shift[i] + rem[i]) % k)]) {
          good[mask * k + r] = 1;
          break;
        }
      }
    }
  }

  if (!good[0]) return [];
  // build the answer greedily, smallest usable number first
  const answer = [];
  let mask = 0;
  let r = 0;
  for (let step = 0; step < n; step++) {
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) continue;
      const nr = (r * shift[i] + rem[i]) % k;
      if (good[(mask | (1 << i)) * k + nr]) {
        answer.push(nums[i]);
        mask |= 1 << i;
        r = nr;
        break;
      }
    }
  }
  return answer;
};

module.exports = { concatenatedDivisibility };
