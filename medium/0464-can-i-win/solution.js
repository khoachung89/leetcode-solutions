/**
 * @param {number} maxChoosableInteger
 * @param {number} desiredTotal
 * @return {boolean}
 */
var canIWin = function (maxChoosableInteger, desiredTotal) {
  const m = maxChoosableInteger;
  if (desiredTotal <= 0) return true;
  if ((m * (m + 1)) / 2 < desiredTotal) return false; // all numbers together never reach the total
  // memo[mask]: 0 unknown, 1 the player to move wins, 2 loses.
  const memo = new Uint8Array(1 << m);

  const wins = (mask, remaining) => {
    if (memo[mask]) return memo[mask] === 1;
    let result = false;
    for (let i = 0; i < m; i++) {
      const bit = 1 << i;
      if (mask & bit) continue;
      if (i + 1 >= remaining || !wins(mask | bit, remaining - i - 1)) {
        result = true;
        break;
      }
    }
    memo[mask] = result ? 1 : 2;
    return result;
  };

  return wins(0, desiredTotal);
};

module.exports = { canIWin };
