/**
 * @param {number[][]} queries
 * @return {number}
 */
var minOperations = function (queries) {
  // sum over x in [1, n] of how many divisions by 4 bring x to 0
  const totalSteps = (n) => {
    let total = 0, lo = 1, k = 1;
    while (lo <= n) {
      const hi = Math.min(n, lo * 4 - 1); // every x in [4^(k-1), 4^k - 1] needs k steps
      total += (hi - lo + 1) * k;
      lo *= 4;
      k++;
    }
    return total;
  };
  let answer = 0;
  for (const [l, r] of queries) {
    const s = totalSteps(r) - totalSteps(l - 1);
    answer += Math.floor((s + 1) / 2); // each operation removes two steps
  }
  return answer;
};

module.exports = { minOperations };
