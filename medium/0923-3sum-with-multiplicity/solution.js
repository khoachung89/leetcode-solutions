/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var threeSumMulti = function (arr, target) {
  const MOD = 1000000007;
  const cnt = new Array(101).fill(0); // values are in 0..100
  for (const v of arr) cnt[v]++;
  let total = 0;
  // choose values x <= y <= z with x + y + z == target, then count index triples
  for (let x = 0; x <= 100; x++) {
    if (cnt[x] === 0) continue;
    for (let y = x; y <= 100; y++) {
      const z = target - x - y;
      if (z < y) break;
      if (z > 100 || cnt[y] === 0 || cnt[z] === 0) continue;
      let ways;
      // each term is at most about 4.5e9 (n <= 3000), exact in a double
      if (x === y && y === z) ways = (cnt[x] * (cnt[x] - 1) * (cnt[x] - 2)) / 6;
      else if (x === y) ways = ((cnt[x] * (cnt[x] - 1)) / 2) * cnt[z];
      else if (y === z) ways = (cnt[x] * cnt[y] * (cnt[y] - 1)) / 2;
      else ways = cnt[x] * cnt[y] * cnt[z];
      total = (total + (ways % MOD)) % MOD;
    }
  }
  return total;
};

module.exports = { threeSumMulti };
