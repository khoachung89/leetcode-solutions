/**
 * @param {number[]} values
 * @param {number[]} labels
 * @param {number} numWanted
 * @param {number} useLimit
 * @return {number}
 */
var largestValsFromLabels = function (values, labels, numWanted, useLimit) {
  const order = values.map((_, i) => i).sort((a, b) => values[b] - values[a]);
  const used = new Map(); // label -> items taken with that label
  let total = 0;
  let taken = 0;
  for (const i of order) {
    if (taken === numWanted) break;
    const u = used.get(labels[i]) || 0;
    if (u < useLimit) {
      // skip labels that are full
      used.set(labels[i], u + 1);
      total += values[i];
      taken++;
    }
  }
  return total;
};

module.exports = { largestValsFromLabels };
