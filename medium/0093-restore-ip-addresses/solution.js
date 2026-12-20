/**
 * @param {string} s
 * @return {string[]}
 */
var restoreIpAddresses = function (s) {
  const result = [];
  const parts = [];
  const backtrack = (start) => {
    const left = 4 - parts.length; // parts still to place
    const remaining = s.length - start;
    if (left === 0) {
      if (remaining === 0) result.push(parts.join("."));
      return;
    }
    if (remaining < left || remaining > 3 * left) return; // every part needs 1 to 3 digits
    for (let len = 1; len <= 3 && start + len <= s.length; len++) {
      const piece = s.slice(start, start + len);
      if ((len > 1 && piece[0] === "0") || Number(piece) > 255) break; // longer pieces fail too
      parts.push(piece);
      backtrack(start + len);
      parts.pop();
    }
  };
  backtrack(0);
  return result;
};

module.exports = { restoreIpAddresses };
