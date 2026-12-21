from typing import List


class Solution:
    def maximumTripletValue(self, nums: List[int]) -> int:
        best = 0
        max_i = 0     # largest value seen so far (candidate nums[i])
        max_diff = 0  # largest nums[i] - nums[j] with i < j seen so far
        for x in nums:
            best = max(best, max_diff * x)  # x plays nums[k]
            max_diff = max(max_diff, max_i - x)  # x plays nums[j]
            max_i = max(max_i, x)  # x plays nums[i]
        return best
