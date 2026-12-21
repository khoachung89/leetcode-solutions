from typing import List


class Solution:
    def minOperations(self, nums: List[int], k: int) -> int:
        seen = set()
        ops = 0
        for x in reversed(nums):
            ops += 1
            if x <= k:
                seen.add(x)
                if len(seen) == k:
                    return ops
        return ops
