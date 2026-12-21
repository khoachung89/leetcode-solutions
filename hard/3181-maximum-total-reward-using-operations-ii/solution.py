from typing import List


class Solution:
    def maxTotalReward(self, rewardValues: List[int]) -> int:
        dp = 1  # bit s is set when total s is reachable
        for v in sorted(set(rewardValues)):
            # v may be added only to totals below v
            dp |= (dp & ((1 << v) - 1)) << v
        return dp.bit_length() - 1
