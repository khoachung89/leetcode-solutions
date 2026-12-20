from typing import List


class Solution:
    def maxDistToClosest(self, seats: List[int]) -> int:
        n = len(seats)
        prev = -1  # index of the last occupied seat seen
        best = 0
        for i, taken in enumerate(seats):
            if taken:
                if prev == -1:
                    best = i  # empty run at the left wall: sit at seat 0
                else:
                    best = max(best, (i - prev) // 2)  # sit in the middle of the gap
                prev = i
        return max(best, n - 1 - prev)  # empty run at the right wall
