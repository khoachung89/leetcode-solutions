from bisect import bisect_left, bisect_right
from typing import List


class Solution:
    def maxWalls(self, robots: List[int], distance: List[int], walls: List[int]) -> int:
        n = len(robots)
        order = sorted(range(n), key=lambda i: robots[i])
        pos = [robots[i] for i in order]
        dist = [distance[i] for i in order]
        ws = sorted(walls)

        def count(lo: int, hi: int) -> int:
            if lo > hi:
                return 0
            return bisect_right(ws, hi) - bisect_left(ws, lo)

        # walls standing on a robot are always destroyed (it fires from there)
        on_robot = sum(count(p, p) for p in pos)
        # shot ranges that leave the robot, cut at the neighbouring robots
        left, right = [], []
        for i in range(n):
            lo_bound = pos[i - 1] + 1 if i > 0 else -(10**18)
            hi_bound = pos[i + 1] - 1 if i < n - 1 else 10**18
            left.append((max(pos[i] - dist[i], lo_bound), pos[i] - 1))
            right.append((pos[i] + 1, min(pos[i] + dist[i], hi_bound)))

        # fl / fr: best walls in the gaps left of robot i when robot i shoots left / right
        fl, fr = count(*left[0]), 0
        for i in range(1, n):
            r_lo, r_hi = right[i - 1]
            l_lo, l_hi = left[i]
            both = count(r_lo, r_hi) + count(l_lo, l_hi) - count(max(r_lo, l_lo), min(r_hi, l_hi))
            nl = max(fl + count(l_lo, l_hi), fr + both)
            nr = max(fl, fr + count(r_lo, r_hi))
            fl, fr = nl, nr
        return max(fl, fr + count(*right[n - 1])) + on_robot
