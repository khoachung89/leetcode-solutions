import math
from typing import List


class Solution:
    def visiblePoints(self, points: List[List[int]], angle: int, location: List[int]) -> int:
        lx, ly = location
        same = 0  # points standing on the observer are always visible
        angles = []
        for x, y in points:
            if x == lx and y == ly:
                same += 1
            else:
                angles.append(math.degrees(math.atan2(y - ly, x - lx)))
        angles.sort()
        # Unroll the circle: a second copy shifted by 360 lets a window wrap past 180 degrees.
        angles += [a + 360 for a in angles]
        best = 0
        left = 0
        eps = 1e-9
        for right in range(len(angles)):
            while angles[right] - angles[left] > angle + eps:
                left += 1
            best = max(best, right - left + 1)
        # A window never holds more than the real number of points (each copy spans 360 > angle).
        return same + min(best, len(angles) // 2)
