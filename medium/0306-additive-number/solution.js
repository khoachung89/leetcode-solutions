/**
 * @param {string} num
 * @return {boolean}
 */
var isAdditive = function (num) {
  const n = num.length;

  // Add two non-negative decimal strings (no overflow at any length).
  const add = (a, b) => {
    let i = a.length - 1;
    let j = b.length - 1;
    let carry = 0;
    const out = [];
    while (i >= 0 || j >= 0 || carry) {
      let d = carry;
      if (i >= 0) d += a.charCodeAt(i--) - 48;
      if (j >= 0) d += b.charCodeAt(j--) - 48;
      out.push(d % 10);
      carry = Math.floor(d / 10);
    }
    return out.reverse().join("");
  };

  // Does the rest of num, from start, continue the sequence a, b, ...?
  const follows = (a, b, start) => {
    while (start < n) {
      const c = add(a, b);
      if (!num.startsWith(c, start)) return false;
      start += c.length;
      a = b;
      b = c;
    }
    return true;
  };

  // The first two numbers fix the whole sequence, so try every pair of lengths.
  for (let i = 1; i < n; i++) {
    if (i > 1 && num[0] === "0") break; // first number would have a leading zero
    for (let j = 1; i + j < n; j++) {
      if (j > 1 && num[i] === "0") break; // second number would have a leading zero
      if (follows(num.slice(0, i), num.slice(i, i + j), i + j)) return true;
    }
  }
  return false;
};

module.exports = { isAdditive };
