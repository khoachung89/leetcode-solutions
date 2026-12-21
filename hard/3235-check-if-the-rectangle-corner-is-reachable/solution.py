from typing import List


class Solution:
    def canReachCorner(self, xCorner: int, yCorner: int, circles: List[List[int]]) -> bool:
        X, Y = xCorner, yCorner
        n = len(circles)

        def covers(cx: int, cy: int, r: int, px: int, py: int) -> bool:
            return (cx - px) ** 2 + (cy - py) ** 2 <= r * r

        def touches_top_left(x: int, y: int, r: int) -> bool:
            return ((x <= X and abs(y - Y) <= r)        # crosses the top edge
                    or (y <= Y and x <= r)              # crosses the left edge
                    or (y > Y and covers(x, y, r, 0, Y)))

        def touches_bottom_right(x: int, y: int, r: int) -> bool:
            return ((y <= Y and abs(x - X) <= r)        # crosses the right edge
                    or (x <= X and y <= r)              # crosses the bottom edge
                    or (x > X and covers(x, y, r, X, 0)))

        def linked(a: List[int], b: List[int]) -> bool:
            x1, y1, r1 = a
            x2, y2, r2 = b
            if (x1 - x2) ** 2 + (y1 - y2) ** 2 > (r1 + r2) ** 2:
                return False
            # A point of the overlap (on the segment between the centres) must lie inside the rectangle.
            return x1 * r2 + x2 * r1 < (r1 + r2) * X and y1 * r2 + y2 * r1 < (r1 + r2) * Y

        for x, y, r in circles:
            if covers(x, y, r, 0, 0) or covers(x, y, r, X, Y):
                return False

        seen = [False] * n
        for s in range(n):
            if seen[s] or not touches_top_left(*circles[s]):
                continue
            seen[s] = True
            stack = [s]
            while stack:
                i = stack.pop()
                if touches_bottom_right(*circles[i]):
                    return False
                for j in range(n):
                    if not seen[j] and linked(circles[i], circles[j]):
                        seen[j] = True
                        stack.append(j)
        return True
