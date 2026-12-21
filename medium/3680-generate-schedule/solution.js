/**
 * @param {number} n
 * @return {number[][]}
 */
var generateSchedule = function (n) {
  if (n < 5) return [];
  const schedule = [];
  for (let d = 2; d <= n - 2; d++) {
    for (let i = 0; i < n; i++) schedule.push([i, (i + d) % n]);
  }
  let first, second;
  if (n % 2 === 1) {
    first = [];
    for (let k = 0; k < n; k++) first.push((2 * k) % n);
    second = first;
  } else {
    const evens = [], odds = [];
    for (let e = 0; e < n; e++) (e % 2 === 0 ? evens : odds).push(e);
    first = evens.concat(odds);
    second = evens.slice(1).concat([evens[0]], odds.slice(1), [odds[0]]);
  }
  for (const e of first) schedule.push([e, (e + 1) % n]);
  for (const e of second) schedule.push([(e + 1) % n, e]);
  return schedule;
};

module.exports = { generateSchedule };
