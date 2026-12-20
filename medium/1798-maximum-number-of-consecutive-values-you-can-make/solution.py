from typing import List


class Solution:
    def getMaximumConsecutive(self, coins: List[int]) -> int:
        reach = 1  # every value in [0, reach) can be made
        for c in sorted(coins):
            if c > reach:
                break  # nothing can make the value `reach`
            reach += c
        return reach
