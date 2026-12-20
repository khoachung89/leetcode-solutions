/**
 * @param {string} s
 * @param {string} locked
 * @return {boolean}
 */
var canBeValid = function (s, locked) {
  const n = s.length;
  if (n % 2 === 1) return false;
  // Left to right: every prefix needs enough '(' or free cells to cover its locked ')'.
  let bal = 0;
  for (let i = 0; i < n; i++) {
    if (locked[i] === "0" || s[i] === "(") bal++;
    else if (--bal < 0) return false;
  }
  // Right to left: every suffix needs enough ')' or free cells to cover its locked '('.
  bal = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (locked[i] === "0" || s[i] === ")") bal++;
    else if (--bal < 0) return false;
  }
  return true;
};

module.exports = { canBeValid };
