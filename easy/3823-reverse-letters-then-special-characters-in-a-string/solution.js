/**
 * @param {string} s
 * @return {string}
 */
var reverseByType = function (s) {
  const isLetter = (c) => c >= "a" && c <= "z";
  const letters = [], others = [];
  for (const c of s) (isLetter(c) ? letters : others).push(c);
  let res = "";
  for (const c of s) res += isLetter(c) ? letters.pop() : others.pop();
  return res;
};

module.exports = { reverseByType };
