from typing import List


class Solution:
    def maxDistance(self, side: int, points: List[List[int]], k: int) -> int:
        perimeter = 4 * side
        pos = []
        for x, y in points:
            # Unfold the boundary into a line: left, top, right, bottom side.
            if x == 0:
                pos.append(y)
            elif y == side:
                pos.append(side + x)
            elif x == side:
                pos.append(3 * side - y)
            else:
                pos.append(4 * side - x)
        pos.sort()
        n = len(pos)

        def feasible(d: int) -> bool:
            nxt = [n] * n  # first point at least d further along
            j = 0
            for i in range(n):
                while j < n and pos[j] - pos[i] < d:
                    j += 1
                nxt[i] = j
            for start in range(n):
                cur = start
                for _ in range(k - 1):
                    cur = nxt[cur]
                    if cur == n:
                        # Later starts only move every pick further right.
                        return False
                if pos[start] + perimeter - pos[cur] >= d:
                    return True
            return False

        lo, hi = 1, side
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if feasible(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
