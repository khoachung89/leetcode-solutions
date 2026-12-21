from typing import List


class Solution:
    def minCost(self, s: str, cost: List[int]) -> int:
        per_char = {}  # character -> total cost of its occurrences
        total = 0
        for ch, c in zip(s, cost):
            per_char[ch] = per_char.get(ch, 0) + c
            total += c
        # keep every copy of the character whose copies are most expensive to delete
        return total - max(per_char.values())
