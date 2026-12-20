/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
var placeWordInCrossword = function (board, word) {
  const rows = board.length;
  const cols = board[0].length;
  const lines = board.map((r) => r.join(""));
  for (let c = 0; c < cols; c++) {
    let col = "";
    for (let r = 0; r < rows; r++) col += board[r][c];
    lines.push(col);
  }
  const rev = word.split("").reverse().join("");
  const fits = (seg, w) => {
    for (let i = 0; i < seg.length; i++) {
      if (seg[i] !== " " && seg[i] !== w[i]) return false;
    }
    return true;
  };
  for (const line of lines) {
    // split each row / column into maximal runs between '#' cells
    for (const seg of line.split("#")) {
      if (seg.length === word.length && (fits(seg, word) || fits(seg, rev))) return true;
    }
  }
  return false;
};

module.exports = { placeWordInCrossword };
