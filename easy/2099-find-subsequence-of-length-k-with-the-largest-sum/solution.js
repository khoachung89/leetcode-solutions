function maxSubsequence(nums, k) {
  // indexes of the k largest values, then put them back in their original order
  const idx = nums.map((_, i) => i);
  idx.sort((a, b) => nums[b] - nums[a]);
  return idx
    .slice(0, k)
    .sort((a, b) => a - b)
    .map((i) => nums[i]);
}

module.exports = { maxSubsequence };
