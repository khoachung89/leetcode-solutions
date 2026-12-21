from typing import List


class Solution:
    def countPartitions(self, nums: List[int]) -> int:
        # left - right = total - 2 * left, which is even exactly when total is even.
        return len(nums) - 1 if sum(nums) % 2 == 0 else 0
