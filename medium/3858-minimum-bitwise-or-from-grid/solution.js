/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumOR = function (grid) {
  let answer = 0;
  let forbidden = 0; // bits we have managed to keep out of the OR
  for (let bit = 16; bit >= 0; bit--) {
    const trial = forbidden | (1 << bit);
    const ok = grid.every((row) => row.some((v) => (v & trial) === 0));
    if (ok) forbidden = trial;
    else answer |= 1 << bit;
  }
  return answer;
};

module.exports = { minimumOR };
