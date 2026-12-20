import random
from typing import List


class Solution:
    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:
        # Quickselect on squared distance: afterwards the k closest points sit in pts[:k].
        pts = points[:]

        def dist(p: List[int]) -> int:
            return p[0] * p[0] + p[1] * p[1]

        lo, hi = 0, len(pts) - 1
        while lo < hi:
            r = random.randint(lo, hi)
            pts[r], pts[hi] = pts[hi], pts[r]
            pivot = dist(pts[hi])
            store = lo
            for i in range(lo, hi):
                if dist(pts[i]) < pivot:
                    pts[i], pts[store] = pts[store], pts[i]
                    store += 1
            pts[store], pts[hi] = pts[hi], pts[store]
            if store == k - 1:
                break
            if store < k - 1:
                lo = store + 1
            else:
                hi = store - 1
        return pts[:k]
