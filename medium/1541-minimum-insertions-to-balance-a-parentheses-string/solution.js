/**
 * @param {string} s
 * @return {number}
 */
var minInsertions = function (s) {
  let open = 0; // '(' still waiting for their '))'
  let inserted = 0;
  const n = s.length;
  let i = 0;
  while (i < n) {
    if (s[i] === "(") {
      open++;
      i++;
      continue;
    }
    // A ')' must come as '))': use the next char or insert one.
    if (i + 1 < n && s[i + 1] === ")") i += 2;
    else {
      inserted++;
      i++;
    }
    // The '))' closes a waiting '(' or needs an inserted one.
    if (open > 0) open--;
    else inserted++;
  }
  // Each leftover '(' still needs '))'.
  return inserted + 2 * open;
};

module.exports = { minInsertions };
