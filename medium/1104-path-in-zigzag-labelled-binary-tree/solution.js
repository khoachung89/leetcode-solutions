/**
 * @param {number} label
 * @return {number[]}
 */
var pathInZigZagTree = function (label) {
  let levelStart = 1;
  while (levelStart * 2 <= label) levelStart *= 2; // first label of label's row
  const path = [];
  while (label >= 1) {
    path.push(label);
    const levelEnd = levelStart * 2 - 1;
    // mirror the label inside its row, then take the ordinary parent
    label = Math.floor((levelStart + levelEnd - label) / 2);
    levelStart = Math.floor(levelStart / 2);
  }
  return path.reverse();
};

module.exports = { pathInZigZagTree };
