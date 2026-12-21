/**
 * @param {string} s
 * @param {number} k
 * @return {character}
 */
var processStr = function (s, k) {
  const n = s.length;
  // length of the result after each step (never built explicitly); at most about 1e15, exact in a double
  const lens = new Array(n + 1).fill(0);
  let cur = 0;
  for (let i = 0; i < n; i++) {
    const ch = s[i];
    if (ch === "*") cur = Math.max(cur - 1, 0);
    else if (ch === "#") cur *= 2;
    else if (ch !== "%") cur += 1;
    lens[i + 1] = cur;
  }
  if (k >= cur) return ".";

  // walk backwards, translating position k into the position it came from
  for (let i = n - 1; i >= 0; i--) {
    const ch = s[i];
    const before = lens[i];
    if (ch === "#") {
      if (k >= before) k -= before; // it sits in the copy
    } else if (ch === "%") {
      k = before - 1 - k;
    } else if (ch !== "*") {
      if (k === before) return ch; // this letter was appended exactly at position k
    }
  }
  return ".";
};

module.exports = { processStr };
