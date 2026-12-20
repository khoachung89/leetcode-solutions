from typing import List


class Solution:
    def maximizeSum(self, nums: List[int], k: int) -> int:
        m = max(nums)
        # picks are m, m + 1, ..., m + k - 1
        return m * k + k * (k - 1) // 2
