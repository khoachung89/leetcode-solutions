/**
 * @param {number} n
 * @param {number[][]} logs
 * @return {number}
 */
var hardestWorker = function (n, logs) {
  let bestId = -1, bestLen = -1, prev = 0;
  for (const [emp, leave] of logs) {
    const len = leave - prev;
    if (len > bestLen || (len === bestLen && emp < bestId)) {
      bestId = emp;
      bestLen = len;
    }
    prev = leave;
  }
  return bestId;
};

module.exports = { hardestWorker };
