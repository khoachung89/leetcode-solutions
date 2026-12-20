/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function (nums, operations) {
  const a = nums.slice();
  const where = new Map(); // value -> index (values stay distinct)
  a.forEach((x, i) => where.set(x, i));
  for (const [oldVal, newVal] of operations) {
    const i = where.get(oldVal);
    where.delete(oldVal);
    a[i] = newVal;
    where.set(newVal, i);
  }
  return a;
};

module.exports = { arrayChange };
