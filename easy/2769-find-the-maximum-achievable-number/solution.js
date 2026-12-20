/**
 * @param {number} num
 * @param {number} t
 * @return {number}
 */
var theMaximumAchievableX = function (num, t) {
  // each operation moves x down by one and num up by one: the gap closes by 2
  return num + 2 * t;
};

module.exports = { theMaximumAchievableX };
