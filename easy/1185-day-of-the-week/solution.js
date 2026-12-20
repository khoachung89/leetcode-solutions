/**
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @return {string}
 */
var dayOfTheWeek = function (day, month, year) {
  const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const isLeap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);

  // Count the days from 1971-01-01, which was a Friday.
  let days = 0;
  for (let y = 1971; y < year; y++) days += isLeap(y) ? 366 : 365;
  for (let m = 1; m < month; m++) days += monthDays[m - 1] + (m === 2 && isLeap(year) ? 1 : 0);
  days += day - 1;
  return names[(5 + days) % 7];
};

module.exports = { dayOfTheWeek };
