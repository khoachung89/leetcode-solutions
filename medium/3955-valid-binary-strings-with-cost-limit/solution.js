/**
 * @param {number} n
 * @param {number} k
 * @return {string[]}
 */
var generateValidStrings = function (n, k) {
  const result = [];
  const chars = [];
  const build = (i, cost, prevOne) => {
    if (i === n) { result.push(chars.join("")); return; }
    chars.push("0");
    build(i + 1, cost, false);
    chars.pop();
    if (!prevOne && cost + i <= k) {
      chars.push("1");
      build(i + 1, cost + i, true);
      chars.pop();
    }
  };
  build(0, 0, false);
  return result;
};

module.exports = { generateValidStrings };
