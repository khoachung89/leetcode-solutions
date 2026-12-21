from bisect import bisect_right
from typing import List


class Solution:
    def maximumWeight(self, intervals: List[List[int]]) -> List[int]:
        n = len(intervals)
        order = sorted(range(n), key=lambda i: intervals[i][0])
        starts = [intervals[i][0] for i in order]
        # nxt[t]: first position (in start order) whose interval starts after interval t ends
        nxt = [bisect_right(starts, intervals[order[t]][1]) for t in range(n)]

        def better(a, b):
            # a and b are (weight, sorted index list): more weight wins, then the smaller list
            return a[0] > b[0] or (a[0] == b[0] and a[1] < b[1])

        # dp[t][c]: best choice of at most c intervals among positions t..n-1
        empty = (0, [])
        dp = [[empty] * 5 for _ in range(n + 1)]
        for t in range(n - 1, -1, -1):
            idx = order[t]
            w = intervals[idx][2]
            row = dp[t]
            for c in range(1, 5):
                skip = dp[t + 1][c]
                rest = dp[nxt[t]][c - 1]
                take = (rest[0] + w, sorted(rest[1] + [idx]))
                row[c] = take if better(take, skip) else skip
        return dp[0][4][1]
