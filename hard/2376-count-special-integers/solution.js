/**
 * @param {number} n
 * @return {number}
 */
var countSpecialNumbers = function (n) {
  const digits = String(n).split("").map(Number);
  const L = digits.length;
  // Ways to fill `take` ordered positions from `avail` unused digits.
  const perm = (avail, take) => {
    let r = 1;
    for (let i = 0; i < take; i++) r *= avail - i;
    return r;
  };
  let total = 0;
  // Numbers with fewer digits than n: first digit 1-9, the rest distinct.
  for (let len = 1; len < L; len++) total += 9 * perm(9, len - 1);
  // Numbers with exactly L digits that are <= n: walk n's digits from the left.
  const used = new Array(10).fill(false);
  for (let i = 0; i < L; i++) {
    const d = digits[i];
    for (let x = i === 0 ? 1 : 0; x < d; x++) {
      if (!used[x]) total += perm(10 - (i + 1), L - i - 1);
    }
    if (used[d]) return total; // n's own prefix repeats a digit
    used[d] = true;
  }
  return total + 1; // n itself has distinct digits
};

module.exports = { countSpecialNumbers };
