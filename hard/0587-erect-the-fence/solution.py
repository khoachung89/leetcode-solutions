from typing import List


class Solution:
    def outerTrees(self, trees: List[List[int]]) -> List[List[int]]:
        def cross(o: List[int], a: List[int], b: List[int]) -> int:
            # > 0: o -> a -> b turns left, < 0: right, 0: the three points are collinear.
            return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

        pts = sorted(trees)

        def chain(order: List[List[int]]) -> List[List[int]]:
            hull: List[List[int]] = []
            for p in order:
                # Pop only on a strict right turn, so points lying on an edge stay on the fence.
                while len(hull) >= 2 and cross(hull[-2], hull[-1], p) < 0:
                    hull.pop()
                hull.append(p)
            return hull

        # Andrew's monotone chain: lower hull left to right, upper hull right to left.
        # When every point is collinear both chains hold all of them, so merge without duplicates.
        seen = set()
        result = []
        for p in chain(pts) + chain(pts[::-1]):
            if (p[0], p[1]) not in seen:
                seen.add((p[0], p[1]))
                result.append(p)
        return result
