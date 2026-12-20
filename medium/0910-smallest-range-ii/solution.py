from typing import List


class Solution:
    def smallestRangeII(self, nums: List[int], k: int) -> int:
        a = sorted(nums)
        n = len(a)
        best = a[-1] - a[0]  # everything moved the same way
        for i in range(n - 1):
            # a[0..i] go up by k, a[i+1..] go down by k
            hi = max(a[i] + k, a[-1] - k)
            lo = min(a[0] + k, a[i + 1] - k)
            best = min(best, hi - lo)
        return best
