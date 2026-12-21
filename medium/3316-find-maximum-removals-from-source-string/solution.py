from typing import List


class Solution:
    def maxRemovals(self, source: str, pattern: str, targetIndices: List[int]) -> int:
        m = len(pattern)
        removable = [0] * len(source)
        for i in targetIndices:
            removable[i] = 1
        neg = float("-inf")
        # dp[j]: most removals so far while pattern[:j] is matched by the kept characters
        dp = [0] + [neg] * m
        for i, ch in enumerate(source):
            t = removable[i]
            for j in range(m, 0, -1):  # right to left so dp[j - 1] is still the old value
                skip = dp[j] + t  # do not use source[i] for the pattern (remove it if allowed)
                if pattern[j - 1] == ch:
                    dp[j] = max(skip, dp[j - 1])  # or keep it as pattern[j - 1]
                else:
                    dp[j] = skip
            dp[0] += t
        return int(dp[m])
