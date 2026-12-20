from typing import List


class Solution:
    def minHeightShelves(self, books: List[List[int]], shelfWidth: int) -> int:
        n = len(books)
        # dp[i] = smallest total height that holds the first i books
        dp = [0] + [float("inf")] * n
        for i in range(1, n + 1):
            width = 0
            height = 0
            # books j..i-1 (0-based) share the last shelf
            for j in range(i - 1, -1, -1):
                width += books[j][0]
                if width > shelfWidth:
                    break
                height = max(height, books[j][1])
                dp[i] = min(dp[i], dp[j] + height)
        return dp[n]
