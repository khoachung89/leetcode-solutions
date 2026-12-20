/**
 * @param {number[]} arr
 * @param {number[][]} pieces
 * @return {boolean}
 */
var canFormArray = function (arr, pieces) {
  const byFirst = new Map(pieces.map((p) => [p[0], p])); // values are distinct
  let i = 0;
  while (i < arr.length) {
    const piece = byFirst.get(arr[i]);
    if (piece === undefined) return false;
    for (const v of piece) {
      if (arr[i] !== v) return false;
      i++;
    }
  }
  return true;
};

module.exports = { canFormArray };
