/**
 * @param {number[][]} board
 * @return {number}
 */
var snakesAndLadders = function (board) {
  const n = board.length;
  const target = n * n;
  const cell = (sq) => { // square number (1-based) -> board value
    const r = Math.floor((sq - 1) / n);
    const c = (sq - 1) % n;
    const row = n - 1 - r; // rows are counted from the bottom
    const col = r % 2 === 0 ? c : n - 1 - c; // every other row runs right to left
    return board[row][col];
  };
  const moves = new Array(target + 1).fill(-1);
  moves[1] = 0;
  const queue = [1];
  for (let head = 0; head < queue.length; head++) {
    const sq = queue[head];
    if (sq === target) return moves[sq];
    for (let nxt = sq + 1; nxt <= Math.min(sq + 6, target); nxt++) {
      const dest = cell(nxt);
      const destSq = dest !== -1 ? dest : nxt; // one snake or ladder, never chained
      if (moves[destSq] === -1) {
        moves[destSq] = moves[sq] + 1;
        queue.push(destSq);
      }
    }
  }
  return -1;
};

module.exports = { snakesAndLadders };
