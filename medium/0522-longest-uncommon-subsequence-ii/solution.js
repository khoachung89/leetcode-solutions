/**
 * @param {string[]} strs
 * @return {number}
 */
var findLUSlength = function (strs) {
  const isSubseq = (small, big) => {
    let i = 0;
    for (const ch of big) if (i < small.length && small[i] === ch) i++;
    return i === small.length;
  };
  // The answer, if any, is a whole string that fits inside no other string.
  let best = -1;
  for (let i = 0; i < strs.length; i++) {
    const s = strs[i];
    if (s.length <= best) continue;
    let unique = true;
    for (let j = 0; j < strs.length && unique; j++) {
      if (i !== j && isSubseq(s, strs[j])) unique = false;
    }
    if (unique) best = s.length;
  }
  return best;
};

module.exports = { findLUSlength };
