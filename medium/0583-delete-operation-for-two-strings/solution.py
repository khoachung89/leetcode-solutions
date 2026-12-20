class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        # Keep the longest common subsequence; delete everything else.
        m, n = len(word1), len(word2)
        dp = [0] * (n + 1)  # dp[j] = LCS of word1[:i] and word2[:j]
        for i in range(1, m + 1):
            diag = 0  # dp[i-1][j-1]
            for j in range(1, n + 1):
                up = dp[j]  # dp[i-1][j]
                if word1[i - 1] == word2[j - 1]:
                    dp[j] = diag + 1
                else:
                    dp[j] = max(up, dp[j - 1])
                diag = up
        return m + n - 2 * dp[n]
