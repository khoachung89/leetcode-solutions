class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)
        # dp[j] = edits to turn the current prefix of word1 into word2[:j].
        dp = list(range(n + 1))  # empty prefix of word1: insert j characters
        for i in range(1, m + 1):
            diag = dp[0]  # dp[i-1][j-1]
            dp[0] = i  # delete all i characters
            for j in range(1, n + 1):
                up = dp[j]  # dp[i-1][j]
                if word1[i - 1] == word2[j - 1]:
                    dp[j] = diag  # last characters match: no edit needed
                else:
                    # replace (diag), delete from word1 (up), insert into word1 (left)
                    dp[j] = 1 + min(diag, up, dp[j - 1])
                diag = up
        return dp[n]
