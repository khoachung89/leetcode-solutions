/**
 * @param {number[]} rating
 * @return {number}
 */
var numTeams = function (rating) {
  const n = rating.length;
  let teams = 0;
  for (let j = 1; j < n - 1; j++) {
    const mid = rating[j];
    let lessLeft = 0;
    let lessRight = 0;
    for (let i = 0; i < j; i++) if (rating[i] < mid) lessLeft++;
    for (let k = j + 1; k < n; k++) if (rating[k] < mid) lessRight++;
    const greaterLeft = j - lessLeft; // ratings are distinct
    const greaterRight = n - 1 - j - lessRight;
    // j is the middle soldier of an increasing or a decreasing team.
    teams += lessLeft * greaterRight + greaterLeft * lessRight;
  }
  return teams;
};

module.exports = { numTeams };
