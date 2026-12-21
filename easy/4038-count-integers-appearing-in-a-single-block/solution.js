/**
 * @param {number[]} nums
 * @return {number}
 */
var countSpecialIntegers = function (nums) {
  const first = new Map();
  const last = new Map();
  const count = new Map();
  nums.forEach((x, i) => {
    if (!first.has(x)) first.set(x, i);
    last.set(x, i);
    count.set(x, (count.get(x) || 0) + 1);
  });
  // one block <=> the span from first to last occurrence holds only x
  let res = 0;
  for (const [x, c] of count) if (last.get(x) - first.get(x) + 1 === c) res++;
  return res;
};

module.exports = { countSpecialIntegers };
