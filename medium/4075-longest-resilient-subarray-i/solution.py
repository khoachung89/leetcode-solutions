from math import gcd
from typing import List


class Solution:
    def resilientSubarray(self, nums: List[int], k: int) -> int:
        # Resilient <=> all elements share one residue r and (length - 1) * r == 0 (mod k).
        n = len(nums)
        best = 1
        i = 0
        while i < n:
            r = nums[i] % k
            j = i
            while j < n and nums[j] % k == r:
                j += 1
            run = j - i
            step = k // gcd(r, k)  # length - 1 must be a multiple of step (1 when r == 0)
            best = max(best, 1 + (run - 1) // step * step)
            i = j
        return best
