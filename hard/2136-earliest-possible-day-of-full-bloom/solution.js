/**
 * @param {number[]} plantTime
 * @param {number[]} growTime
 * @return {number}
 */
var earliestFullBloom = function (plantTime, growTime) {
  const order = plantTime.map((_, i) => i).sort((a, b) => growTime[b] - growTime[a]);
  let day = 0;
  let bloom = 0;
  for (const i of order) {
    day += plantTime[i];
    bloom = Math.max(bloom, day + growTime[i]);
  }
  return bloom;
};

module.exports = { earliestFullBloom };
