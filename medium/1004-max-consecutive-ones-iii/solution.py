from typing import List


class Solution:
    def longestOnes(self, nums: List[int], k: int) -> int:
        # Window [left, right] may contain at most k zeros (the ones we flip).
        left = zeros = best = 0
        for right, x in enumerate(nums):
            if x == 0:
                zeros += 1
            while zeros > k:
                if nums[left] == 0:
                    zeros -= 1
                left += 1
            best = max(best, right - left + 1)
        return best
