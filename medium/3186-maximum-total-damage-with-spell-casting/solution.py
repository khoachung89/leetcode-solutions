from collections import Counter
from typing import List


class Solution:
    def maximumTotalDamage(self, power: List[int]) -> int:
        cnt = Counter(power)
        vals = sorted(cnt)
        dp = [0] * (len(vals) + 1)  # dp[i] = best using the first i distinct values
        j = 0  # vals[:j] are all < vals[i] - 2
        for i, v in enumerate(vals):
            while vals[j] < v - 2:
                j += 1
            dp[i + 1] = max(dp[i], dp[j] + v * cnt[v])
        return dp[-1]
