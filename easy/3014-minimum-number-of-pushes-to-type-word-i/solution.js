/**
 * @param {string} word
 * @return {number}
 */
var minimumPushes = function (word) {
  // all letters are distinct: 8 keys get one letter each at cost 1, then 8 more at cost 2, ...
  let total = 0;
  for (let i = 0; i < word.length; i++) total += Math.floor(i / 8) + 1;
  return total;
};

module.exports = { minimumPushes };
