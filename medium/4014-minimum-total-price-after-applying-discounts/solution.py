from typing import List


class Solution:
    def minPrice(self, prices: List[int], discounts: List[int]) -> float:
        # A discount d on price p saves p * d / 100. Maximise total savings: match the
        # largest discounts with the largest prices, both sorted in decreasing order
        # (rearrangement inequality). Work in integer hundredths, divide once at the end.
        p = sorted(prices, reverse=True)
        d = sorted(discounts, reverse=True)
        saved = 0
        for i in range(min(len(p), len(d))):
            saved += p[i] * d[i]
        return (sum(prices) * 100 - saved) / 100
