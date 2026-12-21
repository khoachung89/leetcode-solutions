from typing import List


class Solution:
    def elevatorRequests(self, n: int, start: int, requests: List[int]) -> int:
        # The served floors always form an interval around start: interval DP on a line.
        points = sorted(set(requests) | {start})
        wanted = set(requests)
        m = len(points)
        pre = [0] * (m + 1)
        for i, p in enumerate(points):
            pre[i + 1] = pre[i] + (1 if p in wanted else 0)
        total = pre[m]
        si = points.index(start)
        INF = float("inf")
        # left[l] / right[l]: best cost with points[l .. l+len-1] served, standing at its
        # left / right end. Each second costs the number of requests still waiting.
        left = [INF] * m
        right = [INF] * m
        left[si] = right[si] = 0
        for length in range(1, m):
            new_left = [INF] * m
            new_right = [INF] * m
            for l in range(max(0, si - length + 1), min(si, m - length) + 1):
                r = l + length - 1
                waiting = total - (pre[r + 1] - pre[l])
                for pos, cost in ((points[l], left[l]), (points[r], right[l])):
                    if cost == INF:
                        continue
                    if l > 0:
                        c = cost + (pos - points[l - 1]) * waiting
                        if c < new_left[l - 1]:
                            new_left[l - 1] = c
                    if r + 1 < m:
                        c = cost + (points[r + 1] - pos) * waiting
                        if c < new_right[l]:
                            new_right[l] = c
            left, right = new_left, new_right
        return min(left[0], right[0])
