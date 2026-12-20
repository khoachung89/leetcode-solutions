from bisect import bisect_left
from typing import List


class Solution:
    def successfulPairs(self, spells: List[int], potions: List[int], success: int) -> List[int]:
        sorted_potions = sorted(potions)
        m = len(sorted_potions)
        result = []
        for s in spells:
            need = (success + s - 1) // s  # smallest potion with s * potion >= success
            result.append(m - bisect_left(sorted_potions, need))
        return result
