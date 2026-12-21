from typing import List


class Solution:
    def maxSum(self, nums: List[int], k: int, mul: int) -> int:
        top = sorted(nums, reverse=True)[:k]
        # the j-th processed element can be scaled by max(1, mul - j); pair big with big
        return sum(x * max(1, mul - j) for j, x in enumerate(top))
