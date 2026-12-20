class Solution:
    def findKthNumber(self, m: int, n: int, k: int) -> int:
        if m > n:
            m, n = n, m  # loop over the shorter side
        lo, hi = 1, m * n
        while lo < hi:
            mid = (lo + hi) // 2
            # How many table entries are <= mid? Row i holds i, 2i, ..., n*i.
            count = 0
            for i in range(1, m + 1):
                count += min(mid // i, n)
            if count >= k:
                hi = mid  # mid is big enough; the answer is mid or smaller
            else:
                lo = mid + 1
        return lo
