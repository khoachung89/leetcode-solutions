from typing import List


class Solution:
    def numWays(self, words: List[str], target: str) -> int:
        MOD = 10**9 + 7
        width, t = len(words[0]), len(target)
        # count[k][c]: how many words have letter c in column k
        count = [[0] * 26 for _ in range(width)]
        for w in words:
            for k, ch in enumerate(w):
                count[k][ord(ch) - 97] += 1
        # dp[j]: ways to build target[:j] using the columns seen so far
        dp = [0] * (t + 1)
        dp[0] = 1
        for k in range(width):
            # go backwards so column k is used at most once per way
            for j in range(min(k + 1, t), 0, -1):
                c = count[k][ord(target[j - 1]) - 97]
                if c:
                    dp[j] = (dp[j] + dp[j - 1] * c) % MOD
        return dp[t]
