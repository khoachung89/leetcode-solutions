/**
 * @param {number[]} target
 * @param {number} n
 * @return {string[]}
 */
var buildArray = function (target, n) {
  const ops = [];
  let cur = 1; // next number the stream will offer
  for (const t of target) {
    // Numbers we do not want are pushed and popped right away.
    while (cur < t) {
      ops.push("Push", "Pop");
      cur++;
    }
    ops.push("Push");
    cur++;
  }
  return ops;
};

module.exports = { buildArray };
