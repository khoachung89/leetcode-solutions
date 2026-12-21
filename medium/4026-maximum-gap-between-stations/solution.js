/**
 * @param {string} skill
 * @param {string} station
 * @return {number}
 */
var maximumGap = function (skill, station) {
  const n = skill.length, m = station.length;
  // earliest[i]: leftmost station worker i can get when workers 0..i match greedily from the left.
  const earliest = new Array(n);
  let j = 0;
  for (let i = 0; i < n; i++) {
    while (station[j] !== skill[i]) j++;
    earliest[i] = j++;
  }
  // latest[i]: rightmost station worker i can get when workers i..n-1 match greedily from the right.
  const latest = new Array(n);
  j = m - 1;
  for (let i = n - 1; i >= 0; i--) {
    while (station[j] !== skill[i]) j--;
    latest[i] = j--;
  }
  let best = 0;
  for (let i = 1; i < n; i++) best = Math.max(best, latest[i] - earliest[i - 1]);
  return best;
};

module.exports = { maximumGap };
