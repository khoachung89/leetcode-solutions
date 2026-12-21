from bisect import bisect_right
from typing import List


class Solution:
    def maxEarnings(self, meetings: List[List[int]]) -> int:
        ms = sorted(meetings, key=lambda m: m[1])
        ends = [m[1] for m in ms]
        # pref[i] = max over the first i meetings (by end) of best[j] - end_j
        pref = [float("-inf")] * (len(ms) + 1)
        answer = 0
        for i, (s, e, r) in enumerate(ms):
            cnt = bisect_right(ends, s)  # meetings ending by time s; all come before i
            best = r
            if cnt > 0:
                best = max(best, r + s + pref[cnt])
            answer = max(answer, best)
            pref[i + 1] = max(pref[i], best - e)
        return answer
