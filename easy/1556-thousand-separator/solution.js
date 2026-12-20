/**
 * @param {number} n
 * @return {string}
 */
var thousandSeparator = function (n) {
  const s = String(n);
  const parts = [];
  // Walk from the right end, cutting off three digits at a time.
  let end = s.length;
  while (end > 3) {
    parts.push(s.slice(end - 3, end));
    end -= 3;
  }
  parts.push(s.slice(0, end));
  return parts.reverse().join(".");
};

module.exports = { thousandSeparator };
