from typing import List


class Solution:
    def maxDigitRange(self, nums: List[int]) -> int:
        def digit_range(x: int) -> int:
            lo, hi = 9, 0
            while x > 0:
                d = x % 10
                lo, hi = min(lo, d), max(hi, d)
                x //= 10
            return hi - lo

        best, total = -1, 0
        for x in nums:
            r = digit_range(x)
            if r > best:
                best, total = r, x  # a new maximum restarts the sum
            elif r == best:
                total += x
        return total
