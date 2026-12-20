/**
 * @param {string} text
 * @return {string}
 */
var arrangeWords = function (text) {
  const words = text.toLowerCase().split(" ");
  // Array.prototype.sort is stable: words of equal length keep their original order.
  words.sort((a, b) => a.length - b.length);
  const result = words.join(" ");
  return result[0].toUpperCase() + result.slice(1);
};

module.exports = { arrangeWords };
