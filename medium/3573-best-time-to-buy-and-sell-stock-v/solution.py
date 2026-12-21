from typing import List


class Solution:
    def maximumProfit(self, prices: List[int], k: int) -> int:
        NEG = float("-inf")
        # free[j]: j transactions finished, holding nothing
        # long_[j]: j finished, a normal transaction open (bought)
        # short[j]: j finished, a short transaction open (sold first)
        free = [0] + [NEG] * k
        long_ = [NEG] * (k + 1)
        short = [NEG] * (k + 1)
        for p in prices:
            # every new value reads only yesterday's values, so a transaction
            # cannot end and another start on the same day
            nfree = free[:]
            for j in range(1, k + 1):
                nfree[j] = max(free[j], long_[j - 1] + p, short[j - 1] - p)
            for j in range(k):
                long_[j] = max(long_[j], free[j] - p)
                short[j] = max(short[j], free[j] + p)
            free = nfree
        return int(max(free))
