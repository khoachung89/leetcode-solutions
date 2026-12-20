/**
 * @param {number} n
 * @return {string}
 */
var countAndSay = function (n) {
  let s = "1";
  for (let step = 1; step < n; step++) {
    const parts = [];
    for (let i = 0; i < s.length; ) {
      // extend j over the run of equal digits starting at i
      let j = i;
      while (j < s.length && s[j] === s[i]) j++;
      parts.push(String(j - i), s[i]);
      i = j;
    }
    s = parts.join("");
  }
  return s;
};

module.exports = { countAndSay };
