/**
 * @param {number[]} matchsticks
 * @return {boolean}
 */
var makesquare = function (matchsticks) {
  const total = matchsticks.reduce((a, b) => a + b, 0);
  if (matchsticks.length < 4 || total % 4 !== 0) return false;
  const side = total / 4;
  const sticks = [...matchsticks].sort((a, b) => b - a); // long sticks first fail fast
  if (sticks[0] > side) return false;
  const sides = [0, 0, 0, 0];

  const place = (i) => {
    if (i === sticks.length) return true; // all sums equal `side` because the total is 4 * side
    for (let s = 0; s < 4; s++) {
      if (sides[s] + sticks[i] > side) continue;
      let seen = false; // same length as an earlier side: same subtree
      for (let t = 0; t < s; t++) if (sides[t] === sides[s]) seen = true;
      if (seen) continue;
      sides[s] += sticks[i];
      if (place(i + 1)) return true;
      sides[s] -= sticks[i];
    }
    return false;
  };

  return place(0);
};

module.exports = { makesquare };
