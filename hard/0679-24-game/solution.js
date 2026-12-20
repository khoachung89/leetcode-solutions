/**
 * @param {number[]} cards
 * @return {boolean}
 */
var judgePoint24 = function (cards) {
  const EPS = 1e-6;
  const solve = (nums) => {
    if (nums.length === 1) return Math.abs(nums[0] - 24) < EPS;
    // Pick any two numbers, replace them by one result, recurse on the shorter list.
    for (let i = 0; i < nums.length; i++) {
      for (let j = i + 1; j < nums.length; j++) {
        const a = nums[i];
        const b = nums[j];
        const rest = nums.filter((_, k) => k !== i && k !== j);
        const results = [a + b, a - b, b - a, a * b];
        if (Math.abs(b) > EPS) results.push(a / b);
        if (Math.abs(a) > EPS) results.push(b / a);
        for (const r of results) if (solve([...rest, r])) return true;
      }
    }
    return false;
  };
  return solve(cards.slice());
};

module.exports = { judgePoint24 };
