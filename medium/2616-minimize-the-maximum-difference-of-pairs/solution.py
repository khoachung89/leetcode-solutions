from typing import List


class Solution:
    def minimizeMax(self, nums: List[int], p: int) -> int:
        nums = sorted(nums)
        n = len(nums)

        def pairs_within(limit: int) -> int:
            # Greedy: pair neighbours from the left whenever their gap fits.
            count, i = 0, 1
            while i < n:
                if nums[i] - nums[i - 1] <= limit:
                    count += 1
                    i += 2
                else:
                    i += 1
            return count

        lo, hi = 0, nums[-1] - nums[0] if n else 0
        while lo < hi:
            mid = (lo + hi) // 2
            if pairs_within(mid) >= p:
                hi = mid
            else:
                lo = mid + 1
        return lo
