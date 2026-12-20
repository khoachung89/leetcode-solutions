from typing import List


class Solution:
    def minimumMoney(self, transactions: List[List[int]]) -> int:
        loss = 0  # total money lost by all losing transactions
        extra = 0  # the largest money that must be in hand for the transaction placed last
        for cost, back in transactions:
            if cost > back:
                loss += cost - back
                extra = max(extra, back)
            else:
                extra = max(extra, cost)
        return loss + extra
