/**
 * @param {string} corridor
 * @return {number}
 */
var numberOfWays = function (corridor) {
  const MOD = 1000000007;
  let seats = 0;
  let plants = 0; // plants since the last seat
  let ways = 1;
  for (const ch of corridor) {
    if (ch === "S") {
      seats++;
      // Seat 2k+1 opens a new section: the divider before it can go in
      // any of the (plants + 1) gaps after seat 2k.
      if (seats >= 3 && seats % 2 === 1) ways = (ways * (plants + 1)) % MOD;
      plants = 0;
    } else if (seats > 0 && seats % 2 === 0) {
      plants++;
    }
  }
  return seats > 0 && seats % 2 === 0 ? ways : 0;
};

module.exports = { numberOfWays };
