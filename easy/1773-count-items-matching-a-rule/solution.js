/**
 * @param {string[][]} items
 * @param {string} ruleKey
 * @param {string} ruleValue
 * @return {number}
 */
var countMatches = function (items, ruleKey, ruleValue) {
  const col = { type: 0, color: 1, name: 2 }[ruleKey];
  let count = 0;
  for (const item of items) if (item[col] === ruleValue) count++;
  return count;
};

module.exports = { countMatches };
