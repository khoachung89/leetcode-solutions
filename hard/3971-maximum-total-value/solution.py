from typing import List

MOD = 10**9 + 7


class Solution:
    def maxTotalValue(self, value: List[int], decay: List[int], m: int) -> int:
        pairs = list(zip(value, decay))

        def count_at_least(t: int) -> int:
            # how many gains are >= t (stops early once it exceeds m)
            c = 0
            for v, d in pairs:
                if v >= t:
                    c += (v - t) // d + 1
                    if c > m:
                        return c
            return c

        def sum_at_least(t: int):
            # (sum, count) of all gains >= t
            s = c = 0
            for v, d in pairs:
                if v >= t:
                    cnt = (v - t) // d + 1
                    c += cnt
                    s += cnt * v - d * cnt * (cnt - 1) // 2
            return s, c

        if count_at_least(1) <= m:
            return sum_at_least(1)[0] % MOD  # every positive gain fits
        # largest threshold t with at least m gains >= t
        lo, hi = 1, max(value)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if count_at_least(mid) >= m:
                lo = mid
            else:
                hi = mid - 1
        s, c = sum_at_least(lo + 1)  # everything strictly above the threshold
        return (s + (m - c) * lo) % MOD  # fill the rest with gains equal to lo
