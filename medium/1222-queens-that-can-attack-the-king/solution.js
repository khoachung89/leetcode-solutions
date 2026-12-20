/**
 * @param {number[][]} queens
 * @param {number[]} king
 * @return {number[][]}
 */
var queensAttacktheKing = function (queens, king) {
  const occupied = new Set(queens.map(([r, c]) => r * 8 + c));
  const result = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      let r = king[0] + dr, c = king[1] + dc;
      while (r >= 0 && r < 8 && c >= 0 && c < 8) {
        if (occupied.has(r * 8 + c)) {
          result.push([r, c]); // the first queen on this ray blocks the rest
          break;
        }
        r += dr;
        c += dc;
      }
    }
  }
  return result;
};

module.exports = { queensAttacktheKing };
