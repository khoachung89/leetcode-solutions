from typing import List


class Solution:
    def minOperationsMaxProfit(self, customers: List[int], boardingCost: int, runningCost: int) -> int:
        waiting = profit = 0
        best_profit, best_turns = 0, -1
        i = 0
        while i < len(customers) or waiting > 0:
            if i < len(customers):
                waiting += customers[i]
            board = min(4, waiting)
            waiting -= board
            profit += board * boardingCost - runningCost
            i += 1  # i rotations done
            if profit > best_profit:  # strict: keep the earliest rotation count
                best_profit, best_turns = profit, i
        return best_turns
