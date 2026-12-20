from typing import List


class Solution:
    def kthSmallest(self, matrix: List[List[int]], k: int) -> int:
        n = len(matrix)

        def count_at_most(v: int) -> int:
            # Staircase walk from the bottom-left corner: O(n).
            count, r, c = 0, n - 1, 0
            while r >= 0 and c < n:
                if matrix[r][c] <= v:
                    count += r + 1  # the whole column above (and including) r is <= v
                    c += 1
                else:
                    r -= 1
            return count

        lo, hi = matrix[0][0], matrix[n - 1][n - 1]
        # Smallest value v with at least k entries <= v; it is always a matrix entry.
        while lo < hi:
            mid = (lo + hi) // 2
            if count_at_most(mid) >= k:
                hi = mid
            else:
                lo = mid + 1
        return lo
