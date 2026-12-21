from functools import lru_cache


class Solution:
    def numberOfBeautifulIntegers(self, low: int, high: int, k: int) -> int:
        def count(n: int) -> int:
            """Beautiful integers in 1..n."""
            if n <= 0:
                return 0
            digits = list(map(int, str(n)))
            size = len(digits)

            @lru_cache(maxsize=None)
            def go(pos: int, diff: int, rem: int, started: bool, tight: bool) -> int:
                # diff = (#even digits) - (#odd digits); rem = value mod k so far.
                if pos == size:
                    return 1 if started and diff == 0 and rem == 0 else 0
                limit = digits[pos] if tight else 9
                total = 0
                for d in range(limit + 1):
                    now_started = started or d != 0
                    nd = diff
                    if now_started:
                        nd += 1 if d % 2 == 0 else -1
                    total += go(pos + 1, nd, (rem * 10 + d) % k, now_started,
                                tight and d == limit)
                return total

            return go(0, 0, 0, False, True)

        return count(high) - count(low - 1)
