/**
 * @param {string[][]} access_times
 * @return {string[]}
 */
var findHighAccessEmployees = function (access_times) {
  const times = new Map(); // name -> minutes since midnight
  for (const [name, hhmm] of access_times) {
    const t = parseInt(hhmm.slice(0, 2), 10) * 60 + parseInt(hhmm.slice(2), 10);
    if (!times.has(name)) times.set(name, []);
    times.get(name).push(t);
  }
  const result = [];
  for (const [name, ts] of times) {
    ts.sort((a, b) => a - b);
    // Three accesses fit in one hour exactly when some window of three
    // consecutive sorted times spans less than 60 minutes.
    for (let i = 0; i + 2 < ts.length; i++) {
      if (ts[i + 2] - ts[i] < 60) {
        result.push(name);
        break;
      }
    }
  }
  return result;
};

module.exports = { findHighAccessEmployees };
