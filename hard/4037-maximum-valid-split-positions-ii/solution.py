from math import gcd
from typing import List


class Solution:
    def maxValidSplits(self, nums: List[int]) -> int:
        n = len(nums)
        pre = [0] * n
        suf = [0] * n
        g = 0
        for i in range(n):
            g = gcd(g, nums[i])
            pre[i] = g
        g = 0
        for i in range(n - 1, -1, -1):
            g = gcd(g, nums[i])
            suf[i] = g

        # sparse table for range gcd
        table = [nums[:]]
        span = 1
        while 2 * span <= n:
            prev = table[-1]
            table.append([gcd(prev[i], prev[i + span]) for i in range(n - 2 * span + 1)])
            span *= 2

        def range_gcd(lo: int, hi: int) -> int:  # inclusive, lo <= hi
            lvl = (hi - lo + 1).bit_length() - 1
            row = table[lvl]
            return gcd(row[lo], row[hi - (1 << lvl) + 1])

        def first_true(lo: int, hi: int, ok) -> int:  # smallest x in [lo, hi] with ok(x); ok is monotone
            while lo < hi:
                mid = (lo + hi) // 2
                if ok(mid):
                    hi = mid
                else:
                    lo = mid + 1
            return lo

        def last_true(lo: int, hi: int, ok) -> int:  # largest x in [lo, hi] with ok(x)
            while lo < hi:
                mid = (lo + hi + 1) // 2
                if ok(mid):
                    lo = mid
                else:
                    hi = mid - 1
            return lo

        # no removal: splits are valid exactly when both sides have gcd G
        G = pre[-1]
        first = first_true(0, n - 1, lambda p: pre[p] == G)
        last = last_true(0, n - 1, lambda p: suf[p] == G)
        best = max(0, last - first)

        for j in range(n):
            left = pre[j - 1] if j > 0 else 0
            right = suf[j + 1] if j < n - 1 else 0
            g2 = gcd(left, right)
            # first kept index whose prefix gcd (without j) is already g2
            if j > 0 and left == g2:
                L = first_true(0, j - 1, lambda p: pre[p] == g2)
            else:
                L = first_true(j + 1, n - 1, lambda q: gcd(left, range_gcd(j + 1, q)) == g2)
            # last kept index whose suffix gcd (without j) is still g2
            if j < n - 1 and right == g2:
                S = last_true(j + 1, n - 1, lambda p: suf[p] == g2)
            else:
                S = last_true(0, j - 1, lambda q: gcd(range_gcd(q, j - 1), right) == g2)
            # positions in the array without j
            nl = L if L < j else L - 1
            ns = S if S < j else S - 1
            best = max(best, ns - nl)
        return best
