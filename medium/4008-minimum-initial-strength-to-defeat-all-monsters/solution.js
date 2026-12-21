/**
 * @param {number[]} monsters
 * @param {number[][]} boosts
 * @return {number}
 */
var minInitialStrength = function (monsters, boosts) {
  const n = monsters.length;
  // Bonus at each index from a difference array over the boost ranges.
  const diff = new Array(n + 1).fill(0);
  for (const [l, r, v] of boosts) {
    diff[l] += v;
    diff[r + 1] -= v;
  }
  const bonus = new Array(n);
  let run = 0;
  for (let i = 0; i < n; i++) {
    run += diff[i];
    bonus[i] = run;
  }
  // need = smallest strength in hand when monster i is met so that monsters i..n-1 all fall.
  // Beat monster i: strength >= monsters[i] - bonus[i]; then, if the next need is positive,
  // strength - monsters[i] must still cover it (a next need of 0 is covered by the clamp).
  // All values stay below 2^53, so plain numbers are exact.
  let need = 0;
  for (let i = n - 1; i >= 0; i--) {
    const nxt = need > 0 ? need + monsters[i] : 0;
    need = Math.max(0, monsters[i] - bonus[i], nxt);
  }
  return need;
};

module.exports = { minInitialStrength };
