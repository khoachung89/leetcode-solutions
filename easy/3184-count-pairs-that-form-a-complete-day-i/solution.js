/**
 * @param {number[]} hours
 * @return {number}
 */
var countCompleteDayPairs = function (hours) {
  const cnt = new Array(24).fill(0); // how many earlier hours have each remainder mod 24
  let pairs = 0;
  for (const h of hours) {
    const r = h % 24;
    pairs += cnt[(24 - r) % 24];
    cnt[r]++;
  }
  return pairs;
};

module.exports = { countCompleteDayPairs };
