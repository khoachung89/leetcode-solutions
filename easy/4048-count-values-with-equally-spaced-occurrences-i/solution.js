/**
 * @param {number[]} nums
 * @return {number}
 */
var countSpecialIntegers = function (nums) {
  const pos = new Map(); // value -> list of indices
  nums.forEach((x, i) => {
    if (!pos.has(x)) pos.set(x, []);
    pos.get(x).push(i);
  });
  let count = 0;
  for (const idx of pos.values()) {
    if (idx.length === 3 && idx[1] - idx[0] === idx[2] - idx[1]) count++;
  }
  return count;
};

module.exports = { countSpecialIntegers };
