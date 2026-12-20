/**
 * @param {string[]} event1
 * @param {string[]} event2
 * @return {boolean}
 */
var haveConflict = function (event1, event2) {
  // "HH:MM" strings compare in time order. Two closed intervals meet
  // unless one ends before the other starts.
  return !(event1[1] < event2[0] || event2[1] < event1[0]);
};

module.exports = { haveConflict };
