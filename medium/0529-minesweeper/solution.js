/**
 * @param {character[][]} board
 * @param {number[]} click
 * @return {character[][]}
 */
var updateBoard = function (board, click) {
  const [r, c] = click;
  if (board[r][c] === "M") {
    board[r][c] = "X"; // stepped on a mine
    return board;
  }
  const m = board.length;
  const n = board[0].length;
  board[r][c] = "B"; // mark as revealed so it is never queued twice
  const queue = [[r, c]];
  for (let head = 0; head < queue.length; head++) {
    const [i, j] = queue[head];
    const nbrs = [];
    for (let di = -1; di <= 1; di++) {
      for (let dj = -1; dj <= 1; dj++) {
        const x = i + di;
        const y = j + dj;
        if ((di || dj) && x >= 0 && x < m && y >= 0 && y < n) nbrs.push([x, y]);
      }
    }
    let mines = 0;
    for (const [x, y] of nbrs) if (board[x][y] === "M") mines++;
    if (mines > 0) {
      board[i][j] = String(mines); // a number stops the spread
      continue;
    }
    for (const [x, y] of nbrs) {
      // blank square: reveal every hidden neighbour
      if (board[x][y] === "E") {
        board[x][y] = "B";
        queue.push([x, y]);
      }
    }
  }
  return board;
};

module.exports = { updateBoard };
