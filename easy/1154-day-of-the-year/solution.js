/**
 * @param {string} date
 * @return {number}
 */
var dayOfYear = function (date) {
  const year = Number(date.slice(0, 4));
  const month = Number(date.slice(5, 7));
  const day = Number(date.slice(8));
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  // Gregorian leap year: divisible by 4, except centuries not divisible by 400.
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) daysInMonth[1] = 29;
  let total = day;
  for (let m = 0; m < month - 1; m++) total += daysInMonth[m];
  return total;
};

module.exports = { dayOfYear };
