from typing import List


class Solution:
    def numEquivDominoPairs(self, dominoes: List[List[int]]) -> int:
        # Values are 1..9, so (small, large) packs into a two-digit key 11..99.
        count = [0] * 100
        pairs = 0
        for a, b in dominoes:
            key = a * 10 + b if a <= b else b * 10 + a
            pairs += count[key]  # pair this domino with every earlier equal one
            count[key] += 1
        return pairs
