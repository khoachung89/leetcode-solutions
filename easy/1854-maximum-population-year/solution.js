/**
 * @param {number[][]} logs
 * @return {number}
 */
var maximumPopulation = function (logs) {
  // delta[y - 1950]: +1 when someone is born, -1 in the year they die.
  const delta = new Array(101).fill(0);
  for (const [birth, death] of logs) {
    delta[birth - 1950]++;
    delta[death - 1950]--;
  }
  let best = 0, alive = 0, year = 1950;
  for (let i = 0; i < 101; i++) {
    alive += delta[i];
    if (alive > best) { // strict: keeps the earliest year on ties
      best = alive;
      year = 1950 + i;
    }
  }
  return year;
};

module.exports = { maximumPopulation };
