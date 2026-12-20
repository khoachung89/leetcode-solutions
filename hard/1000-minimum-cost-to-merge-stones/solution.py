from typing import List


class Solution:
    def mergeStones(self, stones: List[int], k: int) -> int:
        n = len(stones)
        # Each merge removes k - 1 piles; we must go from n piles down to exactly 1.
        if (n - 1) % (k - 1):
            return -1
        prefix = [0] * (n + 1)
        for i, s in enumerate(stones):
            prefix[i + 1] = prefix[i] + s
        # dp[i][j]: least cost to merge stones[i..j] into as few piles as possible,
        # which is ((j - i) % (k - 1)) + 1 piles.
        dp = [[0] * n for _ in range(n)]
        for length in range(k, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                best = float("inf")
                # Left part stones[i..mid] collapses to a single pile (mid steps by k - 1).
                for mid in range(i, j, k - 1):
                    best = min(best, dp[i][mid] + dp[mid + 1][j])
                if (length - 1) % (k - 1) == 0:  # the piles can merge into one: pay the total
                    best += prefix[j + 1] - prefix[i]
                dp[i][j] = best
        return dp[0][n - 1]
