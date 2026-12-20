from typing import List


class Solution:
    def numMovesStones(self, a: int, b: int, c: int) -> List[int]:
        x, y, z = sorted((a, b, c))
        # Most moves: each move shrinks the span by one empty slot at least, and can do it by exactly one.
        most = z - x - 2
        if z - x == 2:
            least = 0  # already consecutive
        elif y - x <= 2 or z - y <= 2:
            least = 1  # one gap is 0 or 1: one jump finishes it
        else:
            least = 2  # move each outer stone next to the middle one
        return [least, most]
