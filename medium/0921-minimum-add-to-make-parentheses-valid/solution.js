/**
 * @param {string} s
 * @return {number}
 */
var minAddToMakeValid = function (s) {
  let open = 0; // '(' still waiting for a match
  let added = 0; // '(' we had to insert for unmatched ')'
  for (const ch of s) {
    if (ch === "(") open++;
    else if (open > 0) open--;
    else added++;
  }
  return added + open;
};

module.exports = { minAddToMakeValid };
