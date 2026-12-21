from typing import List


class Solution:
    def maxCollectedFruits(self, fruits: List[List[int]]) -> int:
        n = len(fruits)
        # the child from (0, 0) has exactly n-1 moves, so it must walk the diagonal
        total = sum(fruits[i][i] for i in range(n))

        def best_upper(g: List[List[int]]) -> int:
            # child from (0, n-1) moving down; it stays strictly above the diagonal
            # (j > i) and can be at column j only if j >= n-1-i
            NEG = float("-inf")
            prev = [NEG] * n
            prev[n - 1] = g[0][n - 1]
            for i in range(1, n - 1):
                cur = [NEG] * n
                for j in range(max(i + 1, n - 1 - i), n):
                    b = max(prev[j - 1], prev[j], prev[j + 1] if j + 1 < n else NEG)
                    cur[j] = b + g[i][j]
                prev = cur
            return prev[n - 1]  # from (n-2, n-1) it steps onto the shared corner

        transposed = [list(row) for row in zip(*fruits)]  # the third child is the mirror image
        return total + best_upper(fruits) + best_upper(transposed)
