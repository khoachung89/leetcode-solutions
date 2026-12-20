/**
 * @param {number[]} arr
 * @return {string}
 */
var largestTimeFromDigits = function (arr) {
  let best = -1; // best time found, in minutes since 00:00
  // Try every ordering of the four positions (4! = 24 of them).
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      for (let k = 0; k < 4; k++) {
        if (i === j || j === k || i === k) continue;
        const m = 6 - i - j - k; // the remaining index
        const hours = arr[i] * 10 + arr[j];
        const minutes = arr[k] * 10 + arr[m];
        if (hours < 24 && minutes < 60) best = Math.max(best, hours * 60 + minutes);
      }
    }
  }
  if (best < 0) return "";
  const pad = (v) => String(v).padStart(2, "0");
  return `${pad(Math.floor(best / 60))}:${pad(best % 60)}`;
};

module.exports = { largestTimeFromDigits };
