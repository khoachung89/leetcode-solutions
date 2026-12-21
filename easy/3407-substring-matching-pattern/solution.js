/**
 * @param {string} s
 * @param {string} p
 * @return {boolean}
 */
var hasMatch = function (s, p) {
  const star = p.indexOf("*");
  const left = p.slice(0, star);
  const right = p.slice(star + 1);
  const i = s.indexOf(left); // earliest match of the left part leaves the most room
  if (i === -1) return false;
  return s.indexOf(right, i + left.length) !== -1;
};

module.exports = { hasMatch };
