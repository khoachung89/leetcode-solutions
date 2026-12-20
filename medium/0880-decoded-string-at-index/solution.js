/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var decodeAtIndex = function (s, k) {
  const isDigit = (c) => c >= "0" && c <= "9";
  // Forward pass: length of the decoded prefix, stopping once it reaches k
  // (so the length never grows past 9 * k and stays an exact integer).
  let size = 0;
  let end = 0;
  for (; end < s.length; end++) {
    const c = s[end];
    size = isDigit(c) ? size * Number(c) : size + 1;
    if (size >= k) break;
  }
  // Backward pass: undo each step, folding k into the shorter prefix.
  for (let i = end; i >= 0; i--) {
    const c = s[i];
    k %= size;
    if (k === 0 && !isDigit(c)) return c; // k pointed at the last letter of the current prefix
    if (isDigit(c)) size /= Number(c);
    else size -= 1;
  }
  return "";
};

module.exports = { decodeAtIndex };
