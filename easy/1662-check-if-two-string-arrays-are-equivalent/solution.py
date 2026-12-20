from typing import List


class Solution:
    def arrayStringsAreEqual(self, word1: List[str], word2: List[str]) -> bool:
        # Walk both concatenations character by character without building them.
        i = a = 0  # word index and char index in word1
        j = b = 0  # word index and char index in word2
        while i < len(word1) and j < len(word2):
            if word1[i][a] != word2[j][b]:
                return False
            a += 1
            if a == len(word1[i]):
                i, a = i + 1, 0
            b += 1
            if b == len(word2[j]):
                j, b = j + 1, 0
        return i == len(word1) and j == len(word2)
