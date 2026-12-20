/**
 * @param {number} n
 * @return {number[]}
 */
var lexicalOrder = function (n) {
  // Pre-order walk of the digit trie (1, 10, 100, ..., 101, ..., 11, ...), without recursion.
  const result = [];
  let cur = 1;
  for (let i = 0; i < n; i++) {
    result.push(cur);
    if (cur * 10 <= n) {
      cur *= 10; // go down to the first child
    } else {
      // Climb while there is no next sibling (last digit 9, or past n).
      while (cur % 10 === 9 || cur + 1 > n) cur = Math.floor(cur / 10);
      cur += 1; // next sibling
    }
  }
  return result;
};

module.exports = { lexicalOrder };
