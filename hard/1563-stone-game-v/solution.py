from typing import List


class Solution:
    def stoneGameV(self, stoneValue: List[int]) -> int:
        n = len(stoneValue)
        prefix = [0] * (n + 1)
        for i, v in enumerate(stoneValue):
            prefix[i + 1] = prefix[i] + v

        def total(i: int, j: int) -> int:
            return prefix[j + 1] - prefix[i]

        # dp[i][j]: best score on stones i..j.
        # best_left[i][j]  = max over k in i..j of total(i, k) + dp[i][k]
        # best_right[i][j] = max over k in i..j of total(k, j) + dp[k][j]
        dp = [[0] * n for _ in range(n)]
        best_left = [[0] * n for _ in range(n)]
        best_right = [[0] * n for _ in range(n)]
        for i in range(n):
            best_left[i][i] = best_right[i][i] = stoneValue[i]

        for i in range(n - 1, -1, -1):
            mid = i - 1  # last split k with 2 * total(i, k) <= total(i, j)
            for j in range(i + 1, n):
                whole = total(i, j)
                while mid + 1 <= j - 1 and 2 * total(i, mid + 1) <= whole:
                    mid += 1
                best = 0
                if mid >= i:
                    # Splits i..mid: the left part is not bigger, keep it.
                    best = best_left[i][mid]
                    if 2 * total(i, mid) == whole:
                        best = max(best, best_right[mid + 1][j])
                if mid + 2 <= j:
                    # Splits after mid: the right part is smaller, keep it.
                    best = max(best, best_right[mid + 2][j])
                dp[i][j] = best
                best_left[i][j] = max(best_left[i][j - 1], whole + best)
                best_right[i][j] = max(best_right[i + 1][j], whole + best)
        return dp[0][n - 1]
