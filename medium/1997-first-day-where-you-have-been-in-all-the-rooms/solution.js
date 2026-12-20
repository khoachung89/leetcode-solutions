/**
 * @param {number[]} nextVisit
 * @return {number}
 */
var firstDayBeenInAllRooms = function (nextVisit) {
  const MOD = 1000000007;
  const n = nextVisit.length;
  // first[i] = day of the first arrival in room i; see solution.md for the recurrence
  const first = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) {
    first[i + 1] = (((2 * first[i] - first[nextVisit[i]] + 2) % MOD) + MOD) % MOD;
  }
  return first[n - 1];
};

module.exports = { firstDayBeenInAllRooms };
