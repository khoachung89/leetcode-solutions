/**
 * @param {string} left
 * @param {string} right
 * @return {number}
 */
var superpalindromesInRange = function (left, right) {
  const lo = BigInt(left);
  const hi = BigInt(right);
  let count = 0;
  for (const odd of [true, false]) {
    for (let k = 1; k < 100000; k++) { // k is the first half of the root
      const h = String(k);
      const tail = (odd ? h.slice(0, -1) : h).split("").reverse().join("");
      const root = BigInt(h + tail);
      const sq = root * root;
      if (sq > hi) break; // roots grow with k, so the squares only get larger
      if (sq >= lo) {
        const t = sq.toString();
        if (t === t.split("").reverse().join("")) count++;
      }
    }
  }
  return count;
};

module.exports = { superpalindromesInRange };
