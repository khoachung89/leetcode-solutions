from typing import List


class Solution:
    def countOfPairs(self, n: int, x: int, y: int) -> List[int]:
        res = [0] * n
        for i in range(1, n + 1):
            for j in range(i + 1, n + 1):
                # walk the line, or go through the extra street in either direction
                d = min(j - i, abs(i - x) + 1 + abs(j - y), abs(i - y) + 1 + abs(j - x))
                res[d - 1] += 2  # ordered pairs: (i, j) and (j, i)
        return res
