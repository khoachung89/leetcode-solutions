/**
 * @param {number[]} salary
 * @return {number}
 */
var average = function (salary) {
  let total = 0, lo = salary[0], hi = salary[0];
  for (const s of salary) {
    total += s;
    lo = Math.min(lo, s);
    hi = Math.max(hi, s);
  }
  return (total - lo - hi) / (salary.length - 2);
};

module.exports = { average };
