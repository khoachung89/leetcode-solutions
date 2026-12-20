/**
 * @param {number[]} releaseTimes
 * @param {string} keysPressed
 * @return {character}
 */
var slowestKey = function (releaseTimes, keysPressed) {
  let bestKey = keysPressed[0];
  let bestDur = releaseTimes[0];
  for (let i = 1; i < releaseTimes.length; i++) {
    const dur = releaseTimes[i] - releaseTimes[i - 1];
    const key = keysPressed[i];
    if (dur > bestDur || (dur === bestDur && key > bestKey)) {
      bestKey = key;
      bestDur = dur;
    }
  }
  return bestKey;
};

module.exports = { slowestKey };
