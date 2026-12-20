/**
 * @param {string} s
 * @param {number} k
 * @param {character} fill
 * @return {string[]}
 */
var divideString = function (s, k, fill) {
  const groups = [];
  for (let i = 0; i < s.length; i += k) {
    const part = s.slice(i, i + k);
    groups.push(part + fill.repeat(k - part.length));
  }
  return groups;
};

module.exports = { divideString };
