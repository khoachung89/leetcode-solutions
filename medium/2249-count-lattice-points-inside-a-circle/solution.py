from typing import List


class Solution:
    def countLatticePoints(self, circles: List[List[int]]) -> int:
        min_x = min(x - r for x, _, r in circles)
        max_x = max(x + r for x, _, r in circles)
        min_y = min(y - r for _, y, r in circles)
        max_y = max(y + r for _, y, r in circles)
        count = 0
        for px in range(min_x, max_x + 1):
            for py in range(min_y, max_y + 1):
                for x, y, r in circles:
                    if (px - x) ** 2 + (py - y) ** 2 <= r * r:
                        count += 1
                        break
        return count
