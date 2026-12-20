/**
 * @param {string} target
 * @return {string}
 */
var alphabetBoardPath = function (target) {
  const moves = [];
  let r = 0;
  let c = 0;
  for (const ch of target) {
    const idx = ch.charCodeAt(0) - 97;
    const nr = Math.floor(idx / 5);
    const nc = idx % 5;
    // Up and left first, down and right after: this never steps off the short last row,
    // whether we are heading to 'z' (left, then down) or leaving it (up, then right).
    if (nr < r) moves.push("U".repeat(r - nr));
    if (nc < c) moves.push("L".repeat(c - nc));
    if (nr > r) moves.push("D".repeat(nr - r));
    if (nc > c) moves.push("R".repeat(nc - c));
    moves.push("!");
    r = nr;
    c = nc;
  }
  return moves.join("");
};

module.exports = { alphabetBoardPath };
