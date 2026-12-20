/**
 * @param {string} num
 * @param {number} k
 * @return {number}
 */
var getMinSwaps = function (num, k) {
  const nextPermutation = (a) => {
    let i = a.length - 2;
    while (a[i] >= a[i + 1]) i--;
    let j = a.length - 1;
    while (a[j] <= a[i]) j--;
    [a[i], a[j]] = [a[j], a[i]];
    for (let l = i + 1, r = a.length - 1; l < r; l++, r--) [a[l], a[r]] = [a[r], a[l]];
  };

  const target = num.split("");
  for (let t = 0; t < k; t++) nextPermutation(target); // a k-th larger one is guaranteed to exist

  const cur = num.split("");
  let swaps = 0;
  for (let i = 0; i < cur.length; i++) {
    let j = i;
    while (cur[j] !== target[i]) j++; // nearest matching digit
    for (; j > i; j--) {
      // bubble it left
      [cur[j], cur[j - 1]] = [cur[j - 1], cur[j]];
      swaps++;
    }
  }
  return swaps;
};

module.exports = { getMinSwaps };
