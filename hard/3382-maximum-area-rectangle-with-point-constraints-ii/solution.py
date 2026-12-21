from typing import List


class Solution:
    def maxRectangleArea(self, xCoord: List[int], yCoord: List[int]) -> int:
        ys = sorted(set(yCoord))
        rank = {y: i + 1 for i, y in enumerate(ys)}
        m = len(ys)
        tree = [0] * (m + 1)

        def add(i):
            while i <= m:
                tree[i] += 1
                i += i & -i

        def prefix(i):
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        pts = sorted(zip(xCoord, yCoord))
        last = {}  # (y1, y2) -> (x, points counted in [y1, y2] up to that column)
        best = -1
        i = 0
        n = len(pts)
        while i < n:
            j = i
            while j < n and pts[j][0] == pts[i][0]:
                add(rank[pts[j][1]])
                j += 1
            x = pts[i][0]
            for t in range(i, j - 1):  # neighbouring points of this column
                y1, y2 = pts[t][1], pts[t + 1][1]
                cnt = prefix(rank[y2]) - prefix(rank[y1] - 1)
                key = (y1, y2)
                if key in last:
                    px, pcnt = last[key]
                    if cnt - pcnt == 2:  # only this column's two corners are new
                        best = max(best, (x - px) * (y2 - y1))
                last[key] = (x, cnt)
            i = j
        return best
