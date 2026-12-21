from typing import List


class Solution:
    def maxIncreasingSubarrays(self, nums: List[int]) -> int:
        prev, cur, best = 0, 0, 0  # lengths of the previous and the current strictly increasing run
        for i, x in enumerate(nums):
            if i > 0 and x > nums[i - 1]:
                cur += 1
            else:
                prev, cur = cur, 1
            best = max(best, cur // 2, min(prev, cur))
        return best
