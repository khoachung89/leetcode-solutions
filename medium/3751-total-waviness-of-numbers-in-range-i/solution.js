/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var totalWaviness = function (num1, num2) {
  let total = 0;
  for (let x = num1; x <= num2; x++) {
    const d = String(x);
    // only inner digits can be peaks or valleys
    for (let i = 1; i < d.length - 1; i++) {
      if ((d[i] > d[i - 1] && d[i] > d[i + 1]) || (d[i] < d[i - 1] && d[i] < d[i + 1])) total++;
    }
  }
  return total;
};

module.exports = { totalWaviness };
