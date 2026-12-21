/**
 * @param {number[]} skills
 * @param {number} k
 * @return {number}
 */
var findWinningPlayer = function (skills, k) {
  let cur = 0, wins = 0; // current champion and its streak
  for (let i = 1; i < skills.length; i++) {
    if (skills[i] > skills[cur]) {
      cur = i;
      wins = 1;
    } else {
      wins++;
    }
    if (wins === k) return cur;
  }
  return cur; // the strongest player: nobody can beat them afterwards
};

module.exports = { findWinningPlayer };
