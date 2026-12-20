/**
 * @param {string} loginTime
 * @param {string} logoutTime
 * @return {number}
 */
var numberOfRounds = function (loginTime, logoutTime) {
  const minutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const start = minutes(loginTime);
  let finish = minutes(logoutTime);
  if (finish < start) finish += 24 * 60; // played past midnight
  const first = Math.floor((start + 14) / 15); // first boundary at or after login
  const last = Math.floor(finish / 15); // last boundary at or before logout
  return Math.max(0, last - first);
};

module.exports = { numberOfRounds };
