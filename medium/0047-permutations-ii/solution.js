/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permuteUnique = function (nums) {
  const sorted = [...nums].sort((a, b) => a - b); // equal values become neighbours
  const result = [];
  const path = [];
  const used = new Array(sorted.length).fill(false);

  const backtrack = () => {
    if (path.length === sorted.length) {
      result.push([...path]);
      return;
    }
    for (let i = 0; i < sorted.length; i++) {
      if (used[i]) continue;
      // Among equal values, always place them in index order; anything else repeats a permutation.
      if (i > 0 && sorted[i] === sorted[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      path.push(sorted[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  };

  backtrack();
  return result;
};

module.exports = { permuteUnique };
