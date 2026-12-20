/**
 * @param {number} turnedOn
 * @return {string[]}
 */
var readBinaryWatch = function (turnedOn) {
  const bits = (x) => {
    let c = 0;
    while (x) {
      c += x & 1;
      x >>= 1;
    }
    return c;
  };
  const result = [];
  for (let h = 0; h < 12; h++) {
    for (let m = 0; m < 60; m++) {
      if (bits(h) + bits(m) === turnedOn) {
        result.push(`${h}:${m < 10 ? "0" : ""}${m}`);
      }
    }
  }
  return result;
};

module.exports = { readBinaryWatch };
