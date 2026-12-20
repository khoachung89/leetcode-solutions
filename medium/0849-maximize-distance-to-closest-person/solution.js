/**
 * @param {number[]} seats
 * @return {number}
 */
var maxDistToClosest = function (seats) {
  const n = seats.length;
  let prev = -1; // index of the last occupied seat seen
  let best = 0;
  for (let i = 0; i < n; i++) {
    if (seats[i] === 1) {
      if (prev === -1) best = i; // empty run at the left wall: sit at seat 0
      else best = Math.max(best, Math.floor((i - prev) / 2)); // sit in the middle of the gap
      prev = i;
    }
  }
  return Math.max(best, n - 1 - prev); // empty run at the right wall
};

module.exports = { maxDistToClosest };
