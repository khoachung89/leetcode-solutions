from typing import List


class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        # AND never grows, so the best AND is max(nums); find the longest run of that value.
        top = max(nums)
        best = run = 0
        for x in nums:
            run = run + 1 if x == top else 0
            best = max(best, run)
        return best
