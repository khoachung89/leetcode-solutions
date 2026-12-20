from typing import List


class Solution:
    def maxAbsoluteSum(self, nums: List[int]) -> int:
        # Any subarray sum is pre[j] - pre[i]; its absolute value is at most max(pre) - min(pre),
        # and that difference is reached by the subarray between the two prefixes.
        hi = lo = cur = 0  # the empty prefix 0 counts
        for x in nums:
            cur += x
            hi = max(hi, cur)
            lo = min(lo, cur)
        return hi - lo
