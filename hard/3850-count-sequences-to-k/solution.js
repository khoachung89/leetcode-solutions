// exponents of 2, 3, 5 for the values 1..6
const EXP = [[0, 0, 0], [0, 0, 0], [1, 0, 0], [0, 1, 0], [2, 0, 0], [0, 0, 1], [1, 1, 0]];

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countSequences = function (nums, k) {
  const n = nums.length;
  const target = [];
  for (const p of [2, 3, 5]) {
    let e = 0;
    while (k % p === 0) { k /= p; e++; }
    target.push(e);
  }
  if (k !== 1) return 0; // k has another prime factor
  // exponent ranges: 2 in [-2n, 2n], 3 and 5 in [-n, n]
  const oa = 2 * n, ob = n, oc = n;
  const A = 4 * n + 1, B = 2 * n + 1, C = 2 * n + 1;
  if (target[0] > oa || target[1] > ob || target[2] > oc) return 0;
  const idx = (a, b, c) => ((a + oa) * B + (b + ob)) * C + (c + oc);
  let dp = new Float64Array(A * B * C);
  dp[idx(0, 0, 0)] = 1;
  for (const x of nums) {
    const [da, db, dc] = EXP[x];
    const step = (da * B + db) * C + dc; // index shift for multiplying by x
    const nxt = new Float64Array(A * B * C);
    for (let i = 0; i < dp.length; i++) {
      const w = dp[i];
      if (w === 0) continue;
      nxt[i] += w;
      nxt[i + step] += w;
      nxt[i - step] += w;
    }
    dp = nxt;
  }
  return dp[idx(target[0], target[1], target[2])];
};

module.exports = { countSequences };
