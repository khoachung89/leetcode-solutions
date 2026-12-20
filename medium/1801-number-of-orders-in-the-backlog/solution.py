import heapq
from typing import List


class Solution:
    def getNumberOfBacklogOrders(self, orders: List[List[int]]) -> int:
        MOD = 10**9 + 7
        buys = []   # max-heap of [-price, amount]
        sells = []  # min-heap of [price, amount]
        for price, amount, kind in orders:
            if kind == 0:
                # A buy eats the cheapest sells priced at most `price`.
                while amount and sells and sells[0][0] <= price:
                    take = min(amount, sells[0][1])
                    amount -= take
                    sells[0][1] -= take
                    if sells[0][1] == 0:
                        heapq.heappop(sells)
                if amount:
                    heapq.heappush(buys, [-price, amount])
            else:
                # A sell eats the most generous buys priced at least `price`.
                while amount and buys and -buys[0][0] >= price:
                    take = min(amount, buys[0][1])
                    amount -= take
                    buys[0][1] -= take
                    if buys[0][1] == 0:
                        heapq.heappop(buys)
                if amount:
                    heapq.heappush(sells, [price, amount])
        total = sum(a for _, a in buys) + sum(a for _, a in sells)
        return total % MOD
