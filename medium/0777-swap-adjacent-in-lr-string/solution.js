/**
 * @param {string} start
 * @param {string} result
 * @return {boolean}
 */
var canTransform = function (start, result) {
  const n = start.length;
  if (result.length !== n) return false;
  let i = 0;
  let j = 0;
  while (true) {
    // Skip the X's: only the order and positions of L and R matter.
    while (i < n && start[i] === "X") i++;
    while (j < n && result[j] === "X") j++;
    if (i === n || j === n) return i === n && j === n;
    if (start[i] !== result[j]) return false; // L and R can never pass each other
    if (start[i] === "L" && i < j) return false; // L only moves left
    if (start[i] === "R" && i > j) return false; // R only moves right
    i++;
    j++;
  }
};

module.exports = { canTransform };
