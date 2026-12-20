/**
 * @param {string} s
 * @return {number}
 */
var secondsToRemoveOccurrences = function (s) {
  let zeros = 0; // zeros seen so far: each one must end up to the right of this '1'
  let time = 0; // second at which the latest '1' reaches its final place
  for (const c of s) {
    if (c === "0") zeros++;
    else if (zeros > 0) time = Math.max(time + 1, zeros);
  }
  return time;
};

module.exports = { secondsToRemoveOccurrences };
