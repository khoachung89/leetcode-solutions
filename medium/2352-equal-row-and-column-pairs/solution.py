from collections import Counter
from typing import List


class Solution:
    def equalPairs(self, grid: List[List[int]]) -> int:
        rows = Counter(tuple(row) for row in grid)
        # zip(*grid) yields the columns as tuples
        return sum(rows[col] for col in zip(*grid))
