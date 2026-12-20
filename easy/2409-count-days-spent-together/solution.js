const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function dayOfYear(date) {
  const month = Number(date.slice(0, 2));
  let total = Number(date.slice(3));
  for (let m = 0; m < month - 1; m++) total += DAYS[m];
  return total;
}

/**
 * @param {string} arriveAlice
 * @param {string} leaveAlice
 * @param {string} arriveBob
 * @param {string} leaveBob
 * @return {number}
 */
var countDaysTogether = function (arriveAlice, leaveAlice, arriveBob, leaveBob) {
  const start = Math.max(dayOfYear(arriveAlice), dayOfYear(arriveBob));
  const stop = Math.min(dayOfYear(leaveAlice), dayOfYear(leaveBob));
  return Math.max(0, stop - start + 1);
};

module.exports = { countDaysTogether };
