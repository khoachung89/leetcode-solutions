from bisect import bisect_right
from typing import List


class Solution:
    def maximumBeauty(self, items: List[List[int]], queries: List[int]) -> List[int]:
        items = sorted(items)
        prices = [p for p, _ in items]
        best = []  # best[i] = max beauty among the i + 1 cheapest items
        running = 0
        for _, beauty in items:
            running = max(running, beauty)
            best.append(running)

        answer = []
        for q in queries:
            k = bisect_right(prices, q)  # number of items with price <= q
            answer.append(best[k - 1] if k else 0)
        return answer
