/**
 * @param {number} n
 * @param {number} brightness
 * @param {number[][]} intervals
 * @return {number}
 */
var minEnergy = function (n, brightness, intervals) {
  // b bulbs can light min(n, 3b) positions (place them at 1, 4, 7, ...),
  // so every active time unit needs ceil(brightness / 3) bulbs
  const bulbs = Math.floor((brightness + 2) / 3);
  // count the active time units: length of the union of the intervals
  const sorted = intervals.map((x) => x.slice()).sort((a, b) => a[0] - b[0]);
  let total = 0;
  let [curS, curE] = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    const [s, e] = sorted[i];
    if (s > curE + 1) {
      total += curE - curS + 1;
      curS = s;
      curE = e;
    } else curE = Math.max(curE, e);
  }
  total += curE - curS + 1;
  return bulbs * total; // at most about 3.4e14, exact in a double
};

module.exports = { minEnergy };
