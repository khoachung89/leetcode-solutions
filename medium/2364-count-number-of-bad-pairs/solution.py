from typing import List


class Solution:
    def countBadPairs(self, nums: List[int]) -> int:
        # j - i == nums[j] - nums[i]  <=>  nums[i] - i == nums[j] - j
        seen = {}
        bad = 0
        for j, x in enumerate(nums):
            key = x - j
            good = seen.get(key, 0)  # earlier indices that pair well with j
            bad += j - good
            seen[key] = good + 1
        return bad
