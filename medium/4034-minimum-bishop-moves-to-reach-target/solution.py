from typing import List


class Solution:
    def minBishopMoves(self, source: List[int], target: List[int]) -> int:
        sr, sc = source
        tr, tc = target
        if (sr + sc) % 2 != (tr + tc) % 2:
            return -1  # a bishop never changes square colour
        if sr - sc == tr - tc or sr + sc == tr + tc:
            return 1  # already on a common diagonal
        return 2
