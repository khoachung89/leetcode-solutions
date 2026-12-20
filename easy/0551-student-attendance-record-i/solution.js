/**
 * @param {string} s
 * @return {boolean}
 */
var checkRecord = function (s) {
  let absences = 0;
  let lateStreak = 0;
  for (const ch of s) {
    if (ch === "A" && ++absences >= 2) return false;
    if (ch === "L") {
      if (++lateStreak >= 3) return false;
    } else {
      lateStreak = 0; // any other day breaks the run of lates
    }
  }
  return true;
};

module.exports = { checkRecord };
