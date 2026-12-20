class Solution:
    def shortestCommonSupersequence(self, str1: str, str2: str) -> str:
        m, n = len(str1), len(str2)
        # dp[i][j] = length of the LCS of the suffixes str1[i:] and str2[j:]
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(m - 1, -1, -1):
            for j in range(n - 1, -1, -1):
                if str1[i] == str2[j]:
                    dp[i][j] = dp[i + 1][j + 1] + 1
                else:
                    dp[i][j] = max(dp[i + 1][j], dp[i][j + 1])
        # walk forward: a shared LCS character is written once, every other character once each
        out = []
        i = j = 0
        while i < m and j < n:
            if str1[i] == str2[j]:
                out.append(str1[i])
                i += 1
                j += 1
            elif dp[i + 1][j] >= dp[i][j + 1]:
                out.append(str1[i])  # str1[i] is not in the LCS we follow
                i += 1
            else:
                out.append(str2[j])
                j += 1
        out.append(str1[i:])
        out.append(str2[j:])
        return "".join(out)
