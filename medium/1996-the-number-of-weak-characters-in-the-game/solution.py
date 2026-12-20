from typing import List


class Solution:
    def numberOfWeakCharacters(self, properties: List[List[int]]) -> int:
        # attack descending; equal attacks by defense ascending, so a character
        # never counts as weak because of someone with the same attack
        properties.sort(key=lambda p: (-p[0], p[1]))
        best_defense = 0
        weak = 0
        for _, defense in properties:
            if defense < best_defense:
                weak += 1
            else:
                best_defense = defense
        return weak
