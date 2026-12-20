/**
 * @param {number[]} flowers
 * @param {number} newFlowers
 * @param {number} target
 * @param {number} full
 * @param {number} partial
 * @return {number}
 */
var maximumBeauty = function (flowers, newFlowers, target, full, partial) {
  // Flowers beyond target never matter, so cap them, then sort.
  const a = flowers.map((f) => Math.min(f, target)).sort((x, y) => x - y);
  const n = a.length;
  if (a[0] === target) return n * full; // every garden is already complete
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + a[i];

  // Gardens a[i..n-1] will be complete, a[0..i-1] stay incomplete.
  // Start with i = number of gardens that are not complete yet.
  let i = n;
  while (a[i - 1] === target) i--;
  let rem = newFlowers;
  let best = 0;
  while (i >= 0 && rem >= 0) {
    if (i === 0) {
      best = Math.max(best, n * full);
      break;
    }
    // Largest j <= i such that the j smallest can all be lifted to a[j-1].
    let lo = 1;
    let hi = i;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (a[mid - 1] * mid - prefix[mid] <= rem) lo = mid;
      else hi = mid - 1;
    }
    const j = lo;
    const minVal = Math.min(Math.floor((prefix[j] + rem) / j), target - 1);
    best = Math.max(best, (n - i) * full + minVal * partial);
    // Make garden i-1 complete as well.
    rem -= target - a[i - 1];
    i--;
  }
  return best;
};

module.exports = { maximumBeauty };
