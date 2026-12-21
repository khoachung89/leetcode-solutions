/**
 * @param {string} s
 * @return {string}
 */
var minimizeStringValue = function (s) {
  const count = new Array(26).fill(0);
  let questions = 0;
  for (const ch of s) {
    if (ch === "?") questions++;
    else count[ch.charCodeAt(0) - 97]++;
  }
  const picks = [];
  for (let q = 0; q < questions; q++) {
    // the least used letter adds the least cost; ties go to the smaller letter
    let c = 0;
    for (let i = 1; i < 26; i++) if (count[i] < count[c]) c = i;
    count[c]++;
    picks.push(c);
  }
  picks.sort((a, b) => a - b); // same cost in any order; sorted gives the smallest string
  const out = s.split("");
  let p = 0;
  for (let i = 0; i < out.length; i++) {
    if (out[i] === "?") out[i] = String.fromCharCode(97 + picks[p++]);
  }
  return out.join("");
};

module.exports = { minimizeStringValue };
