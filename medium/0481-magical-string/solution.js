/**
 * @param {number} n
 * @return {number}
 */
var magicalString = function (n) {
  const s = [1, 2, 2];
  let read = 2; // s[read] says how long the next group is
  while (s.length < n) {
    const next = 3 - s[s.length - 1]; // groups alternate between 1s and 2s
    for (let c = 0; c < s[read]; c++) s.push(next);
    read++;
  }
  let ones = 0;
  for (let i = 0; i < n; i++) if (s[i] === 1) ones++;
  return ones;
};

module.exports = { magicalString };
