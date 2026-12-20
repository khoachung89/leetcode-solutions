/**
 * @param {number[]} piles
 * @param {number} k
 * @return {number}
 */
var minStoneSum = function (piles, k) {
  // bucket counts by pile size: always halve a pile of the largest size first
  const top = Math.max(...piles);
  const cnt = new Array(top + 1).fill(0);
  for (const p of piles) cnt[p]++;
  let v = top;
  while (v > 1 && k > 0) {
    if (cnt[v] > 0) {
      const t = Math.min(cnt[v], k); // halve t piles of size v at once
      cnt[v] -= t;
      cnt[v - Math.floor(v / 2)] += t;
      k -= t;
      if (cnt[v] > 0) continue;
    }
    v--;
  }
  let total = 0;
  for (let i = 1; i <= top; i++) total += i * cnt[i];
  return total;
};

module.exports = { minStoneSum };
