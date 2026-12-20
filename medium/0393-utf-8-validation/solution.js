/**
 * @param {number[]} data
 * @return {boolean}
 */
var validUtf8 = function (data) {
  let pending = 0; // continuation bytes still expected
  for (let b of data) {
    b &= 0xff;
    if (pending > 0) {
      if (b >> 6 !== 0b10) return false;
      pending--;
    } else if (b >> 7 === 0) {
      pending = 0;
    } else if (b >> 5 === 0b110) {
      pending = 1;
    } else if (b >> 4 === 0b1110) {
      pending = 2;
    } else if (b >> 3 === 0b11110) {
      pending = 3;
    } else {
      return false;
    }
  }
  return pending === 0;
};

module.exports = { validUtf8 };
