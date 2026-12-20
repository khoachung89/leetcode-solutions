from typing import List


class Solution:
    def maxTwoEvents(self, events: List[List[int]]) -> int:
        events = sorted(events, key=lambda e: e[0])
        n = len(events)
        starts = [e[0] for e in events]
        # best[i] = largest value among events[i:], best[n] = 0
        best = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            best[i] = max(best[i + 1], events[i][2])
        answer = 0
        for _, end, value in events:
            # first event that starts strictly after this one ends
            lo, hi = 0, n
            while lo < hi:
                mid = (lo + hi) // 2
                if starts[mid] > end:
                    hi = mid
                else:
                    lo = mid + 1
            answer = max(answer, value + best[lo])
        return answer
