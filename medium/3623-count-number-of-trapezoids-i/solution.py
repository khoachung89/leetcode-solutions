from collections import Counter
from typing import List


class Solution:
    def countTrapezoids(self, points: List[List[int]]) -> int:
        MOD = 10**9 + 7
        rows = Counter(y for _, y in points)
        ans = 0
        prefix = 0  # sum of horizontal-segment counts on the rows seen so far
        for cnt in rows.values():
            seg = cnt * (cnt - 1) // 2 % MOD
            ans = (ans + seg * prefix) % MOD
            prefix = (prefix + seg) % MOD
        return ans
