from functools import lru_cache


class Solution:
    def minimumOperationsToMakeEqual(self, x: int, y: int) -> int:
        @lru_cache(maxsize=None)
        def go(v: int) -> int:
            if v <= y:
                return y - v  # dividing would only move further away
            best = v - y
            for d in (5, 11):
                r = v % d
                # step down to a multiple of d, or up to the next one, then divide
                best = min(best, r + 1 + go(v // d), d - r + 1 + go(v // d + 1))
            return best

        return go(x)
