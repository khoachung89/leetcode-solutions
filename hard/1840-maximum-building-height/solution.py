from typing import List


class Solution:
    def maxBuilding(self, n: int, restrictions: List[List[int]]) -> int:
        r = sorted([[1, 0]] + [list(x) for x in restrictions])
        if r[-1][0] != n:
            r.append([n, n - 1])  # the last building is limited only by the slope
        # Tighten every limit using its left neighbour, then its right neighbour.
        for i in range(1, len(r)):
            r[i][1] = min(r[i][1], r[i - 1][1] + r[i][0] - r[i - 1][0])
        for i in range(len(r) - 2, -1, -1):
            r[i][1] = min(r[i][1], r[i + 1][1] + r[i + 1][0] - r[i][0])
        best = 0
        for i in range(1, len(r)):
            d = r[i][0] - r[i - 1][0]
            # Climb from both ends until the two slopes meet.
            best = max(best, (r[i - 1][1] + r[i][1] + d) // 2)
        return best
