from typing import List


class Solution:
    def bestTower(self, towers: List[List[int]], center: List[int], radius: int) -> List[int]:
        cx, cy = center
        best = None  # (quality, x, y) of the best reachable tower so far
        for x, y, q in towers:
            if abs(x - cx) + abs(y - cy) > radius:
                continue
            if best is None or q > best[0] or (q == best[0] and (x, y) < (best[1], best[2])):
                best = (q, x, y)
        return [-1, -1] if best is None else [best[1], best[2]]
