from typing import List


class Solution:
    def maximumProduct(self, nums: List[int], m: int) -> int:
        best = None
        lo = hi = nums[0]  # min and max of nums[0..j-m+1]
        for j in range(m - 1, len(nums)):
            i = j - m + 1
            lo = min(lo, nums[i])
            hi = max(hi, nums[i])
            cand = max(nums[j] * lo, nums[j] * hi)
            if best is None or cand > best:
                best = cand
        return best
