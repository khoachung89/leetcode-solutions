/**
 * @param {string} s
 * @return {number}
 */
var minSwaps = function (s) {
  let ones = 0;
  for (const ch of s) if (ch === "1") ones++;
  const zeros = s.length - ones;
  if (Math.abs(ones - zeros) > 1) return -1;

  const swaps = (first) => {
    const other = first === "0" ? "1" : "0";
    let wrong = 0;
    for (let i = 0; i < s.length; i++) {
      const expected = i % 2 === 0 ? first : other;
      if (s[i] !== expected) wrong++;
    }
    return wrong / 2; // each swap fixes one misplaced '0' and one misplaced '1'
  };

  let best = Infinity;
  if (zeros >= ones) best = Math.min(best, swaps("0"));
  if (ones >= zeros) best = Math.min(best, swaps("1"));
  return best;
};

module.exports = { minSwaps };
