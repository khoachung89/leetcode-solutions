/**
 * @param {number[]} strength
 * @return {number}
 */
var totalStrength = function (strength) {
  const MOD = 1000000007n;
  const n = strength.length;
  // left[i]: previous index with a strictly smaller value (-1 if none)
  // right[i]: next index with a smaller-or-equal value (n if none)
  // so a subarray whose minimum repeats is credited to its rightmost minimum only
  const left = new Array(n).fill(-1);
  const right = new Array(n).fill(n);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && strength[stack[stack.length - 1]] >= strength[i]) right[stack.pop()] = i;
    left[i] = stack.length ? stack[stack.length - 1] : -1;
    stack.push(i);
  }
  // pre[k] = sum of strength[0..k-1]; pp[k] = sum of pre[0..k-1] (both mod MOD)
  // products of two residues exceed 2^53, so the arithmetic uses BigInt
  const pre = new Array(n + 1).fill(0n);
  for (let i = 0; i < n; i++) pre[i + 1] = (pre[i] + BigInt(strength[i])) % MOD;
  const pp = new Array(n + 2).fill(0n);
  for (let k = 0; k <= n; k++) pp[k + 1] = (pp[k] + pre[k]) % MOD;
  let total = 0n;
  for (let i = 0; i < n; i++) {
    const l = left[i], r = right[i];
    // sum over a in (l, i], b in [i, r) of (pre[b + 1] - pre[a])
    const plus = (BigInt(i - l) * (pp[r + 1] - pp[i + 1])) % MOD;
    const minus = (BigInt(r - i) * (pp[i + 1] - pp[l + 1])) % MOD;
    const sum = (((plus - minus) % MOD) + MOD) % MOD;
    total = (total + BigInt(strength[i]) * sum) % MOD;
  }
  return Number(total);
};

module.exports = { totalStrength };
