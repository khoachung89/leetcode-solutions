from functools import lru_cache
from typing import List, Tuple


class Solution:
    def earliestAndLatest(self, n: int, firstPlayer: int, secondPlayer: int) -> List[int]:
        @lru_cache(maxsize=None)
        def solve(n: int, a: int, b: int) -> Tuple[int, int]:
            # a < b are 0-based positions of the two best players among n
            if a + b == n - 1:
                return (1, 1)  # they face each other this round
            pairs = n // 2
            earliest, latest = 10**9, 0
            for mask in range(1 << pairs):
                new_a = new_b = 0
                valid = True
                for i in range(pairs):
                    lo, hi = i, n - 1 - i
                    low_wins = (mask >> i) & 1 == 1
                    # the two best players always win their matches
                    if (lo == a or lo == b) and not low_wins:
                        valid = False
                        break
                    if (hi == a or hi == b) and low_wins:
                        valid = False
                        break
                    w = lo if low_wins else hi
                    if w < a:
                        new_a += 1
                    if w < b:
                        new_b += 1
                if not valid:
                    continue
                if n % 2 == 1:  # the middle player advances without playing
                    mid = n // 2
                    if mid < a:
                        new_a += 1
                    if mid < b:
                        new_b += 1
                e, l = solve((n + 1) // 2, new_a, new_b)
                earliest = min(earliest, e + 1)
                latest = max(latest, l + 1)
            return (earliest, latest)

        e, l = solve(n, firstPlayer - 1, secondPlayer - 1)
        return [e, l]
