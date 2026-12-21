/**
 * @param {string} s
 * @return {string}
 */
var majorityFrequencyGroup = function (s) {
  const freq = new Array(26).fill(0);
  for (const ch of s) freq[ch.charCodeAt(0) - 97]++;
  const groups = new Map();
  for (let c = 0; c < 26; c++) {
    if (freq[c] === 0) continue;
    if (!groups.has(freq[c])) groups.set(freq[c], []);
    groups.get(freq[c]).push(String.fromCharCode(97 + c));
  }
  // Most characters wins; on a tie the larger frequency wins.
  let best = -1;
  for (const [f, chars] of groups) {
    if (best === -1) { best = f; continue; }
    const size = groups.get(best).length;
    if (chars.length > size || (chars.length === size && f > best)) best = f;
  }
  return groups.get(best).join("");
};

module.exports = { majorityFrequencyGroup };
