const MOD = 1000000007n;

const powMod = (base, exp) => {
  let b = BigInt(base) % MOD;
  let e = BigInt(exp);
  let r = 1n;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % MOD;
    b = (b * b) % MOD;
    e >>= 1n;
  }
  return r;
};

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumScore = function (nums, k) {
  const n = nums.length;
  const top = Math.max(...nums);
  // Sieve: score[v] = number of distinct primes dividing v.
  const score = new Int32Array(top + 1);
  for (let p = 2; p <= top; p++) {
    if (score[p] === 0) for (let q = p; q <= top; q += p) score[q]++;
  }
  const s = nums.map((v) => score[v]);
  // left[i]: nearest index to the left with score >= s[i] (it would win the tie).
  // right[i]: nearest index to the right with score > s[i].
  const left = new Array(n).fill(-1);
  const right = new Array(n).fill(n);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && s[stack[stack.length - 1]] < s[i]) right[stack.pop()] = i;
    left[i] = stack.length ? stack[stack.length - 1] : -1;
    stack.push(i);
  }
  const order = [...nums.keys()].sort((a, b) => nums[b] - nums[a]);
  let result = 1n;
  for (const i of order) {
    if (k === 0) break;
    // Number of subarrays in which nums[i] is the chosen element.
    const take = Math.min(k, (i - left[i]) * (right[i] - i));
    result = (result * powMod(nums[i], take)) % MOD;
    k -= take;
  }
  return Number(result);
};

module.exports = { maximumScore };
