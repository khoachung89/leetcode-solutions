from typing import List


class Solution:
    def validSquare(self, p1: List[int], p2: List[int], p3: List[int], p4: List[int]) -> bool:
        pts = [p1, p2, p3, p4]
        # Squared lengths of all 6 segments between the 4 points (integers, no sqrt).
        d = sorted(
            (pts[i][0] - pts[j][0]) ** 2 + (pts[i][1] - pts[j][1]) ** 2
            for i in range(4)
            for j in range(i + 1, 4)
        )
        # 4 equal positive sides, 2 equal diagonals, diagonal^2 = 2 * side^2.
        return d[0] > 0 and d[0] == d[3] and d[4] == d[5] and d[4] == 2 * d[0]
