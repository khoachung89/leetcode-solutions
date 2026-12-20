from bisect import bisect_right
from typing import List


class Solution:
    def maxValue(self, events: List[List[int]], k: int) -> int:
        events = sorted(events)
        n = len(events)
        starts = [e[0] for e in events]
        # nxt[i]: first event that starts strictly after event i ends
        nxt = [bisect_right(starts, events[i][1]) for i in range(n)]
        prev = [0] * (n + 1)  # best using at most j-1 events from suffix i
        for _ in range(k):
            cur = [0] * (n + 1)
            for i in range(n - 1, -1, -1):
                take = events[i][2] + prev[nxt[i]]
                cur[i] = take if take > cur[i + 1] else cur[i + 1]
            prev = cur
        return prev[0]
