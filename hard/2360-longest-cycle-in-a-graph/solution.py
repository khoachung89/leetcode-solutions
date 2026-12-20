from typing import List


class Solution:
    def longestCycle(self, edges: List[int]) -> int:
        n = len(edges)
        stamp = [0] * n  # global visit time, 0 = never visited
        time = 1
        best = -1
        for start in range(n):
            if stamp[start]:
                continue
            first = time  # every node of this walk gets a stamp >= first
            u = start
            while u != -1 and stamp[u] == 0:
                stamp[u] = time
                time += 1
                u = edges[u]
            # Reached a node stamped during this same walk: that is a new cycle.
            if u != -1 and stamp[u] >= first:
                best = max(best, time - stamp[u])
        return best
