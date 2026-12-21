from typing import List


class Solution:
    def calculateScore(self, word: str, chars: str, limits: List[int]) -> int:
        count = [0] * 26
        for ch in word:
            count[ord(ch) - 97] += 1
        # each listed letter scores its occurrences, capped at its limit
        return sum(min(count[ord(ch) - 97], lim) for ch, lim in zip(chars, limits))
