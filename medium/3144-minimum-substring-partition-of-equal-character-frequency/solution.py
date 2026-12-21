class Solution:
    def minimumSubstringsInPartition(self, s: str) -> int:
        n = len(s)
        dp = [0] + [n] * n  # dp[i]: fewest pieces for the prefix s[:i]
        for i in range(1, n + 1):
            cnt = [0] * 26
            distinct = most = 0
            # grow the last piece s[j..i-1] leftwards
            for j in range(i - 1, -1, -1):
                c = ord(s[j]) - 97
                if cnt[c] == 0:
                    distinct += 1
                cnt[c] += 1
                most = max(most, cnt[c])
                if most * distinct == i - j and dp[j] + 1 < dp[i]:
                    dp[i] = dp[j] + 1
        return dp[n]
