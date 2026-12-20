from typing import List


class Solution:
    def minCapability(self, nums: List[int], k: int) -> int:
        def can(cap: int) -> bool:
            # Greedy: take every affordable house as early as possible, skipping its neighbour.
            taken, i = 0, 0
            while i < len(nums):
                if nums[i] <= cap:
                    taken += 1
                    if taken >= k:
                        return True
                    i += 2
                else:
                    i += 1
            return False

        lo, hi = min(nums), max(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if can(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
