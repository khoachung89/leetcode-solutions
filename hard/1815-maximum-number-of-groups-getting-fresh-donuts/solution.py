from functools import lru_cache
from typing import List


class Solution:
    def maxHappyGroups(self, batchSize: int, groups: List[int]) -> int:
        b = batchSize
        cnt = [0] * b
        for g in groups:
            cnt[g % b] += 1
        ans = cnt[0]
        cnt[0] = 0
        # Pair r with b - r: each such pair makes one leftover-free round.
        for r in range(1, b):
            s = b - r
            if r < s:
                p = min(cnt[r], cnt[s])
                ans += p
                cnt[r] -= p
                cnt[s] -= p
            elif r == s:
                ans += cnt[r] // 2
                cnt[r] %= 2

        @lru_cache(maxsize=None)
        def dfs(state: tuple, left: int) -> int:
            best = 0
            happy = 1 if left == 0 else 0
            lst = list(state)
            for r in range(1, b):
                if lst[r]:
                    lst[r] -= 1
                    best = max(best, happy + dfs(tuple(lst), (left + r) % b))
                    lst[r] += 1
            return best

        return ans + dfs(tuple(cnt), 0)
