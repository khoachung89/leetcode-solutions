from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        ops = 0
        prev = nums[0]
        for x in nums[1:]:
            # Raise x just enough to exceed prev; raising more only costs more.
            need = max(x, prev + 1)
            ops += need - x
            prev = need
        return ops
