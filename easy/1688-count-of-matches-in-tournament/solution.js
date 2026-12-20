/**
 * @param {number} n
 * @return {number}
 */
var numberOfMatches = function (n) {
  // Every match knocks out exactly one team, and n - 1 teams must go.
  return n - 1;
};

module.exports = { numberOfMatches };
