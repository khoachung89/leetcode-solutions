/**
 * @param {string[]} details
 * @return {number}
 */
var countSeniors = function (details) {
  let count = 0;
  for (const d of details) {
    const age = (d.charCodeAt(11) - 48) * 10 + (d.charCodeAt(12) - 48);
    if (age > 60) count++;
  }
  return count;
};

module.exports = { countSeniors };
