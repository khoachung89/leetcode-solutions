/**
 * @param {string[]} votes
 * @return {string}
 */
var rankTeams = function (votes) {
  const m = votes[0].length;
  // rank[team][p] = how many voters put the team in position p.
  const rank = new Map();
  for (const team of votes[0]) rank.set(team, new Array(m).fill(0));
  for (const vote of votes) {
    for (let p = 0; p < m; p++) rank.get(vote[p])[p]++;
  }
  // More votes at an earlier position wins; ties fall back to the letter.
  const teams = votes[0].split("");
  teams.sort((a, b) => {
    const ra = rank.get(a), rb = rank.get(b);
    for (let p = 0; p < m; p++) {
      if (ra[p] !== rb[p]) return rb[p] - ra[p];
    }
    return a < b ? -1 : a > b ? 1 : 0;
  });
  return teams.join("");
};

module.exports = { rankTeams };
