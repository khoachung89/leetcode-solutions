from functools import lru_cache


class Solution:
    def beautifulNumbers(self, l: int, r: int) -> int:
        return self._count(r) - self._count(l - 1)

    def _count(self, n: int) -> int:
        """How many x in [1, n] have digit product divisible by digit sum."""
        if n <= 0:
            return 0
        digits = list(map(int, str(n)))
        size = len(digits)

        @lru_cache(maxsize=None)
        def free(pos: int, total: int, prod: int) -> int:
            # the number has started and every digit from pos on is free (0..9)
            if pos == size:
                return 1 if prod % total == 0 else 0
            return sum(free(pos + 1, total + d, prod * d) for d in range(10))

        def go(pos: int, total: int, prod: int, tight: bool, started: bool) -> int:
            if pos == size:
                return 1 if started and prod % total == 0 else 0
            if started and not tight:
                return free(pos, total, prod)
            limit = digits[pos] if tight else 9
            res = 0
            for d in range(limit + 1):
                nt = tight and d == limit
                if not started and d == 0:
                    res += go(pos + 1, 0, 1, nt, False)  # still a leading zero
                else:
                    res += go(pos + 1, total + d, prod * d, nt, True)
            return res

        return go(0, 0, 1, True, False)
