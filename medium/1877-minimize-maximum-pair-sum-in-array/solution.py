from typing import List


class Solution:
    def minPairSum(self, nums: List[int]) -> int:
        nums = sorted(nums)
        i, j = 0, len(nums) - 1
        best = 0
        while i < j:
            # pair the smallest remaining with the largest remaining
            best = max(best, nums[i] + nums[j])
            i += 1
            j -= 1
        return best
