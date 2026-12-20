from functools import lru_cache


class Solution:
    def minDays(self, n: int) -> int:
        @lru_cache(maxsize=None)
        def go(x: int) -> int:
            if x <= 1:
                return x
            # eat single oranges until x is divisible, then take the big step
            return 1 + min(x % 2 + go(x // 2), x % 3 + go(x // 3))

        return go(n)
