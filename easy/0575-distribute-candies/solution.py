from typing import List


class Solution:
    def distributeCandies(self, candyType: List[int]) -> int:
        # She may eat n / 2 candies, and can never get more kinds than exist.
        return min(len(set(candyType)), len(candyType) // 2)
