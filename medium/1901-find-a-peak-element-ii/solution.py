from typing import List


class Solution:
    def findPeakGrid(self, mat: List[List[int]]) -> List[int]:
        lo, hi = 0, len(mat) - 1
        while lo < hi:
            mid = (lo + hi) // 2
            row = mat[mid]
            j = row.index(max(row))  # the row's maximum beats its left and right neighbours
            if row[j] < mat[mid + 1][j]:
                lo = mid + 1  # climbing down the column leads to a peak below
            else:
                hi = mid  # the peak is in rows lo..mid
        row = mat[lo]
        return [lo, row.index(max(row))]
