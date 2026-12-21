/**
 * @param {number[][]} events
 * @return {number}
 */
var buttonWithLongestTime = function (events) {
  let bestIndex = events[0][0], bestTime = events[0][1];
  for (let k = 1; k < events.length; k++) {
    const [index, time] = events[k];
    const duration = time - events[k - 1][1];
    if (duration > bestTime || (duration === bestTime && index < bestIndex)) {
      bestIndex = index;
      bestTime = duration;
    }
  }
  return bestIndex;
};

module.exports = { buttonWithLongestTime };
