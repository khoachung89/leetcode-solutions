/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxDistance = function (s, k) {
  let north = 0, south = 0, east = 0, west = 0, best = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "N") north++;
    else if (ch === "S") south++;
    else if (ch === "E") east++;
    else west++;
    const dist = Math.abs(north - south) + Math.abs(east - west);
    // each change adds 2, but the distance never exceeds the steps taken
    best = Math.max(best, Math.min(dist + 2 * k, i + 1));
  }
  return best;
};

module.exports = { maxDistance };
