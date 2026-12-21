/**
 * @param {string} s
 * @return {string}
 */
var processStr = function (s) {
  let res = [];
  for (const ch of s) {
    if (ch === "*") {
      if (res.length > 0) res.pop();
    } else if (ch === "#") {
      res = res.concat(res); // duplicate the current result
    } else if (ch === "%") {
      res.reverse();
    } else {
      res.push(ch);
    }
  }
  return res.join("");
};

module.exports = { processStr };
