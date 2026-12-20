from typing import List


class Solution:
    def distinctAverages(self, nums: List[int]) -> int:
        nums = sorted(nums)
        sums = set()
        i, j = 0, len(nums) - 1
        # Each round removes the current smallest and largest; the average is
        # sum / 2, so distinct sums give distinct averages (no floats needed).
        while i < j:
            sums.add(nums[i] + nums[j])
            i += 1
            j -= 1
        return len(sums)
