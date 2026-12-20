/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
var exist = function (board, word) {
  const rows = board.length;
  const cols = board[0].length;
  // quick reject: the board must hold enough of every letter
  const have = new Map();
  for (const row of board) for (const ch of row) have.set(ch, (have.get(ch) || 0) + 1);
  const need = new Map();
  for (const ch of word) need.set(ch, (need.get(ch) || 0) + 1);
  for (const [ch, cnt] of need) if ((have.get(ch) || 0) < cnt) return false;
  // start from the rarer end so the search branches less
  if (have.get(word[0]) > have.get(word[word.length - 1])) word = word.split("").reverse().join("");

  const dfs = (r, c, i) => {
    if (i === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[i]) return false;
    board[r][c] = "#"; // mark as used on the current path
    const found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);
    board[r][c] = word[i]; // restore
    return found;
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
};

module.exports = { exist };
