from functools import lru_cache


class Solution:
    def countBalanced(self, low: int, high: int) -> int:
        def count_upto(x: int) -> int:
            # balanced numbers in [1, x]
            if x < 10:
                return 0
            digits = list(map(int, str(x)))
            n = len(digits)

            @lru_cache(maxsize=None)
            def go(pos: int, diff: int, tight: bool) -> int:
                # diff = alternating digit sum so far; leading zeros add nothing
                if pos == n:
                    return 1 if diff == 0 else 0
                limit = digits[pos] if tight else 9
                sign = 1 if pos % 2 == 0 else -1
                total = 0
                for d in range(limit + 1):
                    total += go(pos + 1, diff + sign * d, tight and d == limit)
                return total

            # the count includes 0 (all digits zero); 1..9 never balance
            return go(0, 0, True) - 1

        return count_upto(high) - count_upto(low - 1)
