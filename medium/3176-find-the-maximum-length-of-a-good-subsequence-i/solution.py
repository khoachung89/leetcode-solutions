from typing import List


class Solution:
    def maximumLength(self, nums: List[int], k: int) -> int:
        # dp[v][j]: longest good subsequence ending with value v using at most j changes
        dp = {}
        best = [0] * (k + 1)  # best[j]: max of dp[v][j] over all values v
        for x in nums:
            row = dp.setdefault(x, [0] * (k + 1))
            for j in range(k, -1, -1):  # descending, so best[j - 1] is still the old value
                row[j] = max(row[j], best[j - 1] if j > 0 else 0) + 1
                best[j] = max(best[j], row[j])
        return best[k]
