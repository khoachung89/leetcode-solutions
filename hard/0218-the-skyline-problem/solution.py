from typing import List


class Solution:
    def getSkyline(self, buildings: List[List[int]]) -> List[List[int]]:
        def build(lo: int, hi: int) -> List[List[int]]:
            # skyline of buildings[lo..hi]
            if lo == hi:
                left, right, height = buildings[lo]
                return [[left, height], [right, 0]]
            mid = (lo + hi) // 2
            return merge(build(lo, mid), build(mid + 1, hi))

        def merge(a: List[List[int]], b: List[List[int]]) -> List[List[int]]:
            out = []
            i = j = 0
            ha = hb = 0  # current height of each skyline
            while i < len(a) or j < len(b):
                xa = a[i][0] if i < len(a) else float("inf")
                xb = b[j][0] if j < len(b) else float("inf")
                x = min(xa, xb)
                if xa == x:
                    ha = a[i][1]
                    i += 1
                if xb == x:
                    hb = b[j][1]
                    j += 1
                h = max(ha, hb)
                if not out or out[-1][1] != h:  # keep only changes in height
                    out.append([x, h])
            return out

        return build(0, len(buildings) - 1) if buildings else []
