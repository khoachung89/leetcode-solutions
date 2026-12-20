from typing import List


class Solution:
    def minimumSize(self, nums: List[int], maxOperations: int) -> int:
        lo, hi = 1, max(nums)
        while lo < hi:
            cap = (lo + hi) // 2
            # splits needed so that every bag holds at most cap balls
            ops = sum((x - 1) // cap for x in nums)
            if ops <= maxOperations:
                hi = cap
            else:
                lo = cap + 1
        return lo
