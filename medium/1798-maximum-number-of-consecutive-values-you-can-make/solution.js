/**
 * @param {number[]} coins
 * @return {number}
 */
var getMaximumConsecutive = function (coins) {
  const sorted = [...coins].sort((a, b) => a - b);
  let reach = 1; // every value in [0, reach) can be made
  for (const c of sorted) {
    if (c > reach) break; // nothing can make the value `reach`
    reach += c;
  }
  return reach;
};

module.exports = { getMaximumConsecutive };
