/**
 * @param {number[][]} hats
 * @return {number}
 */
var numberWays = function (hats) {
  const MOD = 1000000007;
  const n = hats.length;
  // For each hat, the people who like it.
  const fans = Array.from({ length: 41 }, () => []);
  hats.forEach((liked, person) => {
    for (const h of liked) fans[h].push(person);
  });

  const full = (1 << n) - 1;
  // dp[mask] = ways to give distinct hats (among those processed so far) to exactly the
  // people in mask. Each hat goes to nobody or to one fan.
  const dp = new Array(1 << n).fill(0);
  dp[0] = 1;
  for (let h = 1; h <= 40; h++) {
    if (fans[h].length === 0) continue;
    // Downward over masks so each hat is used at most once (like 0/1 knapsack).
    for (let mask = full; mask >= 0; mask--) {
      const ways = dp[mask];
      if (ways === 0) continue;
      for (const p of fans[h]) {
        const bit = 1 << p;
        if ((mask & bit) === 0) dp[mask | bit] = (dp[mask | bit] + ways) % MOD;
      }
    }
  }
  return dp[full];
};

module.exports = { numberWays };
