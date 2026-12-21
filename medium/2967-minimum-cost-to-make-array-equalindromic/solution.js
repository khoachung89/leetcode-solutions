function isPal(x) {
  const s = String(x);
  for (let i = 0, j = s.length - 1; i < j; i++, j--) if (s[i] !== s[j]) return false;
  return true;
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumCost = function (nums) {
  const arr = [...nums].sort((a, b) => a - b);
  const median = arr[arr.length >> 1];
  // nearest palindromes on both sides of the median (the gap is at most ~10^4)
  let lo = median;
  while (!isPal(lo)) lo--;
  let hi = median;
  while (!isPal(hi)) hi++;
  const cost = (y) => {
    let s = 0; // at most 10^5 * 10^9, still an exact double
    for (const x of arr) s += Math.abs(x - y);
    return s;
  };
  // the total distance is convex in y, so the best palindrome is lo or hi
  return Math.min(cost(lo), cost(hi));
};

module.exports = { minimumCost };
