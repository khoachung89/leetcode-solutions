/**
 * @param {string} s
 * @return {number}
 */
var minimumLength = function (s) {
  const cnt = new Array(26).fill(0);
  for (const ch of s) cnt[ch.charCodeAt(0) - 97]++;
  let res = 0;
  // a letter seen c times can be cut down to 1 (c odd) or 2 (c even)
  for (const c of cnt) if (c > 0) res += c % 2 === 1 ? 1 : 2;
  return res;
};

module.exports = { minimumLength };
