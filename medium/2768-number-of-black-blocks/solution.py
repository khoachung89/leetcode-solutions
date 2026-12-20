from typing import List


class Solution:
    def countBlackBlocks(self, m: int, n: int, coordinates: List[List[int]]) -> List[int]:
        blocks = {}  # top-left cell of a 2x2 block -> black cells inside it
        for x, y in coordinates:
            for a in (x - 1, x):
                for b in (y - 1, y):
                    if 0 <= a < m - 1 and 0 <= b < n - 1:
                        key = a * n + b
                        blocks[key] = blocks.get(key, 0) + 1
        result = [0] * 5
        for count in blocks.values():
            result[count] += 1
        result[0] = (m - 1) * (n - 1) - len(blocks)
        return result
