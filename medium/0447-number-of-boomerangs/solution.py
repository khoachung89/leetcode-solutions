from typing import List


class Solution:
    def numberOfBoomerangs(self, points: List[List[int]]) -> int:
        total = 0
        for ax, ay in points:
            # How many points lie at each squared distance from the anchor (ax, ay).
            count = {}
            for bx, by in points:
                d = (ax - bx) ** 2 + (ay - by) ** 2
                count[d] = count.get(d, 0) + 1
            # c points at the same distance give c * (c - 1) ordered pairs (j, k).
            for c in count.values():
                total += c * (c - 1)
        return total
