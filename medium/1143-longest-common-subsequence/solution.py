class Solution:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        if len(text2) > len(text1):
            text1, text2 = text2, text1
        n = len(text2)
        dp = [0] * (n + 1)  # dp[j]: LCS of the processed prefix of text1 and text2[:j]
        for ch in text1:
            diag = 0  # previous row's dp[j - 1]
            for j in range(1, n + 1):
                above = dp[j]
                if ch == text2[j - 1]:
                    dp[j] = diag + 1
                elif dp[j - 1] > dp[j]:
                    dp[j] = dp[j - 1]
                diag = above
        return dp[n]
