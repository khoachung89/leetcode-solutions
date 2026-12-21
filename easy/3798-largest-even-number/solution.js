/**
 * @param {string} s
 * @return {string}
 */
var largestEven = function (s) {
  // keep everything up to the last '2'; any other choice is shorter or smaller
  return s.slice(0, s.lastIndexOf("2") + 1);
};

module.exports = { largestEven };
