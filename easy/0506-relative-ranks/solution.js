/**
 * @param {number[]} score
 * @return {string[]}
 */
var findRelativeRanks = function (score) {
  const medals = ["Gold Medal", "Silver Medal", "Bronze Medal"];
  // Athlete indices from highest score to lowest; position in this order is the place.
  const order = score.map((_, i) => i).sort((a, b) => score[b] - score[a]);
  const result = new Array(score.length);
  order.forEach((i, place) => {
    result[i] = place < 3 ? medals[place] : String(place + 1);
  });
  return result;
};

module.exports = { findRelativeRanks };
