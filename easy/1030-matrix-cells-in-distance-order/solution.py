from typing import List


class Solution:
    def allCellsDistOrder(self, rows: int, cols: int, rCenter: int, cCenter: int) -> List[List[int]]:
        # Bucket sort: distances are small integers, at most (rows - 1) + (cols - 1).
        buckets = [[] for _ in range(rows + cols - 1)]
        for r in range(rows):
            for c in range(cols):
                buckets[abs(r - rCenter) + abs(c - cCenter)].append([r, c])
        return [cell for bucket in buckets for cell in bucket]
