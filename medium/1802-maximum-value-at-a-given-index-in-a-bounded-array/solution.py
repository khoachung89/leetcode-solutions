class Solution:
    def maxValue(self, n: int, index: int, maxSum: int) -> int:
        def side(v: int, cnt: int) -> int:
            # sum of cnt cells next to a peak v, each one less than the last, never below 1
            if v - 1 >= cnt:
                return (v - 1 + v - cnt) * cnt // 2
            return (v - 1) * v // 2 + (cnt - (v - 1))

        lo, hi = 1, maxSum
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if mid + side(mid, index) + side(mid, n - index - 1) <= maxSum:
                lo = mid
            else:
                hi = mid - 1
        return lo
