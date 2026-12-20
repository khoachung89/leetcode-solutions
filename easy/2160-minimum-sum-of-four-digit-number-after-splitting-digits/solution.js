/**
 * @param {number} num
 * @return {number}
 */
var minimumSum = function (num) {
  const d = String(num).split("").map(Number).sort((a, b) => a - b);
  // The two smallest digits take the tens places, the two largest the units.
  return (d[0] + d[1]) * 10 + d[2] + d[3];
};

module.exports = { minimumSum };
