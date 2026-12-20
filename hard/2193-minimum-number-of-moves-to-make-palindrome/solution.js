/**
 * @param {string} s
 * @return {number}
 */
var minMovesToMakePalindrome = function (s) {
  const chars = s.split("");
  let left = 0;
  let right = chars.length - 1;
  let moves = 0;
  while (left < right) {
    // Find the partner of chars[left], scanning in from the right end.
    let k = right;
    while (chars[k] !== chars[left]) k--;
    if (k === left) {
      // chars[left] has no partner: it is the middle letter. Nudge it one
      // step right and retry; it drifts toward the centre over time.
      [chars[left], chars[left + 1]] = [chars[left + 1], chars[left]];
      moves++;
      continue;
    }
    // Bubble the partner out to position `right`.
    for (let j = k; j < right; j++) [chars[j], chars[j + 1]] = [chars[j + 1], chars[j]];
    moves += right - k;
    left++;
    right--;
  }
  return moves;
};

module.exports = { minMovesToMakePalindrome };
