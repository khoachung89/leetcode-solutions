from typing import List


class Solution:
    def finalPrices(self, prices: List[int]) -> List[int]:
        ans = prices[:]
        stack = []  # indexes still waiting for a discount; their prices strictly increase upward
        for j, p in enumerate(prices):
            while stack and prices[stack[-1]] >= p:
                ans[stack.pop()] -= p  # p is the first later price not above it
            stack.append(j)
        return ans
