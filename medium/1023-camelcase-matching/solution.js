/**
 * @param {string[]} queries
 * @param {string} pattern
 * @return {boolean[]}
 */
var camelMatch = function (queries, pattern) {
  const matches = (q) => {
    let j = 0; // next pattern character to find
    for (const ch of q) {
      if (j < pattern.length && ch === pattern[j]) j++;
      else if (ch >= "A" && ch <= "Z") return false; // an uppercase letter we were not allowed to insert
    }
    return j === pattern.length;
  };
  return queries.map(matches);
};

module.exports = { camelMatch };
