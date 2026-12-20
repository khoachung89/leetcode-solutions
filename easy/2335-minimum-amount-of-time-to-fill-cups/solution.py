from typing import List


class Solution:
    def fillCups(self, amount: List[int]) -> int:
        # Each second fills at most 2 cups, and never 2 of the same type.
        return max(max(amount), (sum(amount) + 1) // 2)
