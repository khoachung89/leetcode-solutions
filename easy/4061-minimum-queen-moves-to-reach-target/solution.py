from typing import List


class Solution:
    def minQueenMoves(self, source: List[int], target: List[int]) -> int:
        dr = abs(source[0] - target[0])
        dc = abs(source[1] - target[1])
        if dr == 0 and dc == 0:
            return 0
        if dr == 0 or dc == 0 or dr == dc:  # same row, column or diagonal
            return 1
        return 2  # e.g. along the row to the target's column, then along that column
