class Solution:
    def longestPalindrome(self, word1: str, word2: str) -> int:
        s = word1 + word2
        n, n1 = len(s), len(word1)
        # dp[i][j] = longest palindromic subsequence of s[i..j]
        dp = [[0] * n for _ in range(n)]
        best = 0
        for i in range(n - 1, -1, -1):
            dp[i][i] = 1
            row, below = dp[i], dp[i + 1] if i + 1 < n else None
            for j in range(i + 1, n):
                if s[i] == s[j]:
                    row[j] = below[j - 1] + 2
                    # the outer pair uses one char from each word
                    if i < n1 <= j and row[j] > best:
                        best = row[j]
                else:
                    row[j] = below[j] if below[j] > row[j - 1] else row[j - 1]
        return best
