from typing import List


class Solution:
    def compareBitonicSums(self, nums: List[int]) -> int:
        peak = 0
        while peak + 1 < len(nums) and nums[peak + 1] > nums[peak]:
            peak += 1
        ascending = sum(nums[: peak + 1])
        descending = sum(nums[peak:])
        if ascending > descending:
            return 0
        if descending > ascending:
            return 1
        return -1
