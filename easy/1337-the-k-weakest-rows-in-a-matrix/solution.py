from typing import List


class Solution:
    def kWeakestRows(self, mat: List[List[int]], k: int) -> List[int]:
        def soldiers(row: List[int]) -> int:
            # Soldiers (1s) come first, so binary search for the first 0.
            lo, hi = 0, len(row)
            while lo < hi:
                mid = (lo + hi) // 2
                if row[mid] == 1:
                    lo = mid + 1
                else:
                    hi = mid
            return lo

        order = sorted(range(len(mat)), key=lambda i: (soldiers(mat[i]), i))
        return order[:k]
