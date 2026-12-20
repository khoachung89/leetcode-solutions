/**
 * @param {number[]} usageLimits
 * @return {number}
 */
var maxIncreasingGroups = function (usageLimits) {
  const sorted = [...usageLimits].sort((p, q) => p - q);
  let total = 0; // usage available from the smallest limits seen so far
  let k = 0; // groups built so far (sizes 1..k)
  for (const u of sorted) {
    total += u;
    // Group k+1 needs the running total to reach 1 + 2 + ... + (k+1).
    if (total >= ((k + 1) * (k + 2)) / 2) k++;
  }
  return k;
};

module.exports = { maxIncreasingGroups };
