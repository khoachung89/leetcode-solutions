/**
 * @param {number[]} stones
 * @return {number[]}
 */
var numMovesStonesII = function (stones) {
  const s = [...stones].sort((a, b) => a - b);
  const n = s.length;
  // Max: the first move gives up one end gap; afterwards every empty slot can be used once.
  const most = Math.max(s[n - 1] - s[1], s[n - 2] - s[0]) - (n - 2);
  // Min: slide a window of width n and count the stones already inside it.
  let least = n;
  let i = 0;
  for (let j = 0; j < n; j++) {
    while (s[j] - s[i] + 1 > n) i++;
    const inside = j - i + 1;
    if (inside === n - 1 && s[j] - s[i] + 1 === n - 1) {
      // n-1 stones packed tightly and one far away: needs 2 moves, not 1.
      least = Math.min(least, 2);
    } else {
      least = Math.min(least, n - inside);
    }
  }
  return [least, most];
};

module.exports = { numMovesStonesII };
