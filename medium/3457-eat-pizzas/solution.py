from typing import List


class Solution:
    def maxWeight(self, pizzas: List[int]) -> int:
        a = sorted(pizzas)
        days = len(a) // 4
        odd = (days + 1) // 2
        even = days // 2
        idx = len(a) - 1
        total = 0
        for _ in range(odd):  # odd days: the heaviest pizza of the day counts
            total += a[idx]
            idx -= 1
        for _ in range(even):  # even days: the second heaviest counts
            idx -= 1
            total += a[idx]
            idx -= 1
        return total
