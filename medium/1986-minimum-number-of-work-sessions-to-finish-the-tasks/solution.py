from typing import List


class Solution:
    def minSessions(self, tasks: List[int], sessionTime: int) -> int:
        n = len(tasks)
        full = 1 << n
        # best[mask] = (sessions opened, time used in the last session), minimal lexicographically
        INF = (n + 1, 0)
        best = [INF] * full
        best[0] = (1, 0)
        for mask in range(full):
            cnt, used = best[mask]
            if cnt > n:
                continue
            for i in range(n):
                if mask >> i & 1:
                    continue
                t = tasks[i]
                cand = (cnt, used + t) if used + t <= sessionTime else (cnt + 1, t)
                nm = mask | (1 << i)
                if cand < best[nm]:
                    best[nm] = cand
        return best[full - 1][0]
