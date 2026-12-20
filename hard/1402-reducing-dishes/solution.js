/**
 * @param {number[]} satisfaction
 * @return {number}
 */
var maxSatisfaction = function (satisfaction) {
  // Take dishes from the most satisfying down. Adding a dish to the front of the chosen
  // set shifts every chosen dish one slot later, so the total grows by the sum of the
  // chosen values (new one included). Keep going while that sum is positive.
  const sorted = [...satisfaction].sort((a, b) => b - a);
  let total = 0;
  let suffix = 0;
  for (const s of sorted) {
    suffix += s;
    if (suffix <= 0) break;
    total += suffix;
  }
  return total;
};

module.exports = { maxSatisfaction };
