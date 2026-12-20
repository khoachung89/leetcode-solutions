/**
 * @param {string} colors
 * @param {number[]} neededTime
 * @return {number}
 */
var minCost = function (colors, neededTime) {
  let total = 0;
  let keep = 0; // largest time in the current run of equal colours (the balloon we keep)
  for (let i = 0; i < neededTime.length; i++) {
    if (i > 0 && colors[i] !== colors[i - 1]) keep = 0;
    const t = neededTime[i];
    total += Math.min(keep, t); // remove the cheaper of the kept one and the new one
    keep = Math.max(keep, t);
  }
  return total;
};

module.exports = { minCost };
