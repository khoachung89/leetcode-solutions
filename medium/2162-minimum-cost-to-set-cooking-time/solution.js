/**
 * @param {number} startAt
 * @param {number} moveCost
 * @param {number} pushCost
 * @param {number} targetSeconds
 * @return {number}
 */
var minCostSetTime = function (startAt, moveCost, pushCost, targetSeconds) {
  const cost = (minutes, seconds) => {
    const digits = String(minutes * 100 + seconds); // leading zeros are never typed
    let total = 0, finger = startAt;
    for (const ch of digits) {
      const d = ch.charCodeAt(0) - 48;
      if (d !== finger) {
        total += moveCost;
        finger = d;
      }
      total += pushCost;
    }
    return total;
  };
  let best = Infinity;
  for (let minutes = 0; minutes < 100; minutes++) {
    const seconds = targetSeconds - 60 * minutes;
    if (seconds >= 0 && seconds <= 99) best = Math.min(best, cost(minutes, seconds));
  }
  return best;
};

module.exports = { minCostSetTime };
