from math import gcd
from typing import List


class Solution:
    def resilientSubarray(self, nums: List[int], k: int) -> int:
        # Removing any element x leaves sum - x, so every element must be
        # congruent to the sum mod k: all residues in the window are equal (r),
        # and then length * r == r (mod k), i.e. (length - 1) * r == 0 (mod k).
        n = len(nums)
        best = 1
        i = 0
        while i < n:
            r = nums[i] % k
            j = i
            while j < n and nums[j] % k == r:
                j += 1
            m = j - i  # length of this run of equal residues
            step = k // gcd(r, k)  # (L - 1) must be a multiple of step (gcd(0, k) = k)
            best = max(best, 1 + (m - 1) // step * step)
            i = j
        return best
