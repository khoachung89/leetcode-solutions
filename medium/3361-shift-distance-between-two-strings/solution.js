/**
 * @param {string} s
 * @param {string} t
 * @param {number[]} nextCost
 * @param {number[]} previousCost
 * @return {number}
 */
var shiftDistance = function (s, t, nextCost, previousCost) {
  // prefix sums over the alphabet written twice, so a wrap-around is a plain range
  const nxt = new Array(53).fill(0);
  const prv = new Array(53).fill(0);
  for (let i = 0; i < 52; i++) {
    nxt[i + 1] = nxt[i] + nextCost[i % 26];
    prv[i + 1] = prv[i] + previousCost[i % 26];
  }
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const x = s.charCodeAt(i) - 97, y = t.charCodeAt(i) - 97;
    const fwd = nxt[y + (y < x ? 26 : 0)] - nxt[x]; // nextCost[x .. y-1]
    const back = prv[x + (x < y ? 26 : 0) + 1] - prv[y + 1]; // previousCost[y+1 .. x]
    total += Math.min(fwd, back);
  }
  return total;
};

module.exports = { shiftDistance };
