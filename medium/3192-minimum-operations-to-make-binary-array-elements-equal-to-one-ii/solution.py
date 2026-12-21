from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        ops = 0
        for x in nums:
            # after `ops` suffix flips, x currently reads as x ^ (ops & 1)
            if x ^ (ops & 1) == 0:
                ops += 1
        return ops
