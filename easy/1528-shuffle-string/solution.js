/**
 * @param {string} s
 * @param {number[]} indices
 * @return {string}
 */
var restoreString = function (s, indices) {
  const out = new Array(s.length);
  for (let k = 0; k < s.length; k++) out[indices[k]] = s[k]; // the character goes straight to its target slot
  return out.join("");
};

module.exports = { restoreString };
