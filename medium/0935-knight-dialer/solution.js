/**
 * @param {number} n
 * @return {number}
 */
var knightDialer = function (n) {
  const MOD = 1000000007;
  // moves[d] = digits a knight can jump to from digit d on the phone pad
  const moves = [[4, 6], [6, 8], [7, 9], [4, 8], [0, 3, 9], [], [0, 1, 7], [2, 6], [1, 3], [2, 4]];
  let ways = new Array(10).fill(1); // numbers of length 1 ending at each digit
  for (let step = 1; step < n; step++) {
    const next = new Array(10).fill(0);
    for (let d = 0; d < 10; d++)
      for (const e of moves[d]) next[e] = (next[e] + ways[d]) % MOD;
    ways = next;
  }
  return ways.reduce((a, b) => (a + b) % MOD, 0);
};

module.exports = { knightDialer };
