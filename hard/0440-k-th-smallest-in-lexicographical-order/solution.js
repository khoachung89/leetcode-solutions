/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findKthNumber = function (n, k) {
  // how many numbers in [1, n] start with this prefix (denary trie subtree)
  const subtreeSize = (prefix) => {
    let count = 0;
    let first = prefix;
    let last = prefix;
    while (first <= n) {
      count += Math.min(n, last) - first + 1;
      first *= 10;
      last = last * 10 + 9;
    }
    return count;
  };

  let cur = 1;
  k -= 1; // we are standing on the 1st number already
  while (k > 0) {
    const size = subtreeSize(cur);
    if (size <= k) {
      k -= size; // skip the whole subtree, move to the next sibling
      cur += 1;
    } else {
      k -= 1; // step down into the first child
      cur *= 10;
    }
  }
  return cur;
};

module.exports = { findKthNumber };
