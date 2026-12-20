const ALL = 0x3fe; // bits 1..9

function popcount(x) {
  let n = 0;
  for (; x; x &= x - 1) n++;
  return n;
}

/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solveSudoku = function (board) {
  // bit d of rows[r] / cols[c] / boxes[b] is set when digit d is already used there
  const rows = new Array(9).fill(0);
  const cols = new Array(9).fill(0);
  const boxes = new Array(9).fill(0);
  const box = (r, c) => Math.floor(r / 3) * 3 + Math.floor(c / 3);
  const empty = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === ".") {
        empty.push([r, c]);
      } else {
        const bit = 1 << Number(board[r][c]);
        rows[r] |= bit;
        cols[c] |= bit;
        boxes[box(r, c)] |= bit;
      }
    }
  }
  const candidates = (r, c) => ALL & ~(rows[r] | cols[c] | boxes[box(r, c)]);

  const fill = (k) => {
    if (k === empty.length) return true;
    // pick the empty cell with the fewest candidates and move it to position k
    let best = k;
    let bestCount = 10;
    for (let i = k; i < empty.length; i++) {
      const cnt = popcount(candidates(empty[i][0], empty[i][1]));
      if (cnt < bestCount) {
        best = i;
        bestCount = cnt;
        if (cnt <= 1) break;
      }
    }
    if (bestCount === 0) return false; // dead end
    [empty[k], empty[best]] = [empty[best], empty[k]];
    const [r, c] = empty[k];
    const b = box(r, c);
    let mask = candidates(r, c);
    while (mask) {
      const bit = mask & -mask; // lowest candidate
      mask ^= bit;
      rows[r] |= bit;
      cols[c] |= bit;
      boxes[b] |= bit;
      board[r][c] = String(31 - Math.clz32(bit));
      if (fill(k + 1)) return true;
      rows[r] ^= bit; // undo and try the next digit
      cols[c] ^= bit;
      boxes[b] ^= bit;
    }
    board[r][c] = ".";
    return false;
  };

  fill(0);
};

module.exports = { solveSudoku };
