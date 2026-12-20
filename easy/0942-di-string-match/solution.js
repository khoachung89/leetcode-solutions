/**
 * @param {string} s
 * @return {number[]}
 */
var diStringMatch = function (s) {
  // For 'I' take the smallest unused number (anything later is bigger);
  // for 'D' take the largest (anything later is smaller).
  let lo = 0;
  let hi = s.length;
  const res = [];
  for (const c of s) res.push(c === "I" ? lo++ : hi--);
  res.push(lo); // lo === hi: the one number left
  return res;
};

module.exports = { diStringMatch };
