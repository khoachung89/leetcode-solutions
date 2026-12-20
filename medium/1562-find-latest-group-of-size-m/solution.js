/**
 * @param {number[]} arr
 * @param {number} m
 * @return {number}
 */
var findLatestStep = function (arr, m) {
  const n = arr.length;
  if (m === n) return n; // the last step makes one group of size n
  // length[i] is the size of the group that ends or starts at i;
  // only the two end cells of a group are kept up to date.
  const length = new Array(n + 2).fill(0);
  let groupsOfM = 0;
  let latest = -1;
  for (let i = 0; i < n; i++) {
    const pos = arr[i];
    const left = length[pos - 1];
    const right = length[pos + 1];
    const size = left + right + 1;
    length[pos - left] = size;
    length[pos + right] = size;
    if (left === m) groupsOfM--;
    if (right === m) groupsOfM--;
    if (size === m) groupsOfM++;
    if (groupsOfM > 0) latest = i + 1;
  }
  return latest;
};

module.exports = { findLatestStep };
