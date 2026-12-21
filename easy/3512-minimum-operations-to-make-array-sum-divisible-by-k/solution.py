from typing import List


class Solution:
    def minOperations(self, nums: List[int], k: int) -> int:
        # each operation lowers the sum by exactly 1, so remove the remainder
        return sum(nums) % k
