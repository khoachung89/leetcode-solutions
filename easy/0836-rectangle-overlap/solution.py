from typing import List


class Solution:
    def isRectangleOverlap(self, rec1: List[int], rec2: List[int]) -> bool:
        # The overlap is a rectangle of positive width and positive height.
        width_ok = min(rec1[2], rec2[2]) > max(rec1[0], rec2[0])
        height_ok = min(rec1[3], rec2[3]) > max(rec1[1], rec2[1])
        return width_ok and height_ok
