/**
 * @param {string} date
 * @return {string}
 */
var convertDateToBinary = function (date) {
  // each part becomes its binary form without leading zeros
  return date
    .split("-")
    .map((part) => parseInt(part, 10).toString(2))
    .join("-");
};

module.exports = { convertDateToBinary };
