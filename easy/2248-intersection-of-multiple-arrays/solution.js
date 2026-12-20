/**
 * @param {number[][]} nums
 * @return {number[]}
 */
var intersection = function (nums) {
  const count = new Array(1001).fill(0); // values are in 1..1000
  for (const arr of nums) for (const x of arr) count[x]++;
  const result = [];
  for (let v = 0; v <= 1000; v++) if (count[v] === nums.length) result.push(v);
  return result;
};

module.exports = { intersection };
