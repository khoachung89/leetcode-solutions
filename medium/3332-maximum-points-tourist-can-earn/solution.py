from typing import List


class Solution:
    def maxScore(self, n: int, k: int, stayScore: List[List[int]], travelScore: List[List[int]]) -> int:
        # best[c] = most points with the days so far done and the tourist now in city c.
        best = [0] * n  # any start city, nothing earned yet
        for day in range(k):
            stay = stayScore[day]
            nxt = [best[c] + stay[c] for c in range(n)]
            for src in range(n):
                b = best[src]
                row = travelScore[src]
                for dst in range(n):
                    v = b + row[dst]
                    if v > nxt[dst]:
                        nxt[dst] = v
            best = nxt
        return max(best)
