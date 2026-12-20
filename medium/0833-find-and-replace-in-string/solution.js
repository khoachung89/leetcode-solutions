/**
 * @param {string} s
 * @param {number[]} indices
 * @param {string[]} sources
 * @param {string[]} targets
 * @return {string}
 */
var findReplaceString = function (s, indices, sources, targets) {
  // match[i] = the operation that replaces at position i (or -1).
  // All checks look at the original string, so they are done first.
  const match = new Array(s.length).fill(-1);
  for (let op = 0; op < indices.length; op++) {
    if (s.startsWith(sources[op], indices[op])) match[indices[op]] = op;
  }
  const parts = [];
  let i = 0;
  while (i < s.length) {
    const op = match[i];
    if (op >= 0) {
      parts.push(targets[op]);
      i += sources[op].length;
    } else {
      parts.push(s[i]);
      i++;
    }
  }
  return parts.join("");
};

module.exports = { findReplaceString };
