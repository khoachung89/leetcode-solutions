/**
 * @param {number} num
 * @return {number}
 */
var countEven = function (num) {
  let count = 0;
  for (let x = 1; x <= num; x++) {
    let s = 0;
    for (let y = x; y > 0; y = Math.floor(y / 10)) s += y % 10;
    if (s % 2 === 0) count++;
  }
  return count;
};

module.exports = { countEven };
