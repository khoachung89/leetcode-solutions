/**
 * @param {string[]} products
 * @param {string} searchWord
 * @return {string[][]}
 */
var suggestedProducts = function (products, searchWord) {
  const sorted = [...products].sort(); // default sort compares UTF-16 code units
  const result = [];
  let start = 0;
  let prefix = "";
  for (const ch of searchWord) {
    prefix += ch;
    // Lower bound: the first product >= prefix, searching only from the previous start.
    let lo = start, hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < prefix) lo = mid + 1;
      else hi = mid;
    }
    start = lo;
    const group = [];
    for (let i = start; i < Math.min(start + 3, sorted.length); i++) {
      if (!sorted[i].startsWith(prefix)) break;
      group.push(sorted[i]);
    }
    result.push(group);
  }
  return result;
};

module.exports = { suggestedProducts };
