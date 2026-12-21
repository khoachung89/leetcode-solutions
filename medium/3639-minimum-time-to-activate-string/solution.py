from typing import List


class Solution:
    def minTime(self, s: str, order: List[int], k: int) -> int:
        n = len(s)
        if n * (n + 1) // 2 < k:
            return -1

        def valid_count(t: int) -> int:
            star = [False] * n
            for i in range(t + 1):
                star[order[i]] = True
            free = 0  # substrings with no star
            run = 0
            for i in range(n):
                if star[i]:
                    run = 0
                else:
                    run += 1
                    free += run
            return n * (n + 1) // 2 - free

        lo, hi = 0, n - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if valid_count(mid) >= k:
                hi = mid
            else:
                lo = mid + 1
        return lo
