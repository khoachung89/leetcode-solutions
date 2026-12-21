/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var minimumOperationsToMakeKPeriodic = function (word, k) {
  const count = new Map();
  let best = 0;
  for (let i = 0; i < word.length; i += k) {
    const block = word.substring(i, i + k);
    const c = (count.get(block) || 0) + 1;
    count.set(block, c);
    if (c > best) best = c;
  }
  return word.length / k - best;
};

module.exports = { minimumOperationsToMakeKPeriodic };
