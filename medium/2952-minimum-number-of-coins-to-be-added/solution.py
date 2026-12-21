from typing import List


class Solution:
    def minimumAddedCoins(self, coins: List[int], target: int) -> int:
        coins.sort()
        reach = 0  # every sum in 1..reach can be formed
        added = 0
        i = 0
        while reach < target:
            if i < len(coins) and coins[i] <= reach + 1:
                reach += coins[i]
                i += 1
            else:
                # reach + 1 is missing: add a coin of exactly that value.
                reach += reach + 1
                added += 1
        return added
