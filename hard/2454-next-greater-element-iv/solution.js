/**
 * @param {number[]} nums
 * @return {number[]}
 */
var secondGreaterElement = function (nums) {
  const ans = new Array(nums.length).fill(-1);
  const first = []; // waiting for the first greater element (values decreasing)
  const second = []; // saw one greater element, waiting for the second (values decreasing)
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    while (second.length && nums[second[second.length - 1]] < x) ans[second.pop()] = x;
    const moved = [];
    while (first.length && nums[first[first.length - 1]] < x) moved.push(first.pop());
    for (let j = moved.length - 1; j >= 0; j--) second.push(moved[j]); // keep the decreasing order
    first.push(i);
  }
  return ans;
};

module.exports = { secondGreaterElement };
