from typing import List


class Solution:
    def numberOfPairs(self, points: List[List[int]]) -> int:
        # Left to right; on the same column, top to bottom.
        pts = sorted(points, key=lambda p: (p[0], -p[1]))
        pairs = 0
        for i in range(len(pts)):
            top_y = pts[i][1]
            highest = None  # highest y taken so far below top_y, to the right of i
            for j in range(i + 1, len(pts)):
                y = pts[j][1]
                # j must not be above i, and must be above every earlier candidate,
                # otherwise that candidate would lie inside the rectangle.
                if y <= top_y and (highest is None or y > highest):
                    pairs += 1
                    highest = y
                    if y == top_y:
                        break  # nothing further can fit above this one
        return pairs
