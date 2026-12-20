from typing import List


class Solution:
    def checkDistances(self, s: str, distance: List[int]) -> bool:
        first = [-1] * 26  # index of each letter's first occurrence
        for i, ch in enumerate(s):
            c = ord(ch) - ord("a")
            if first[c] == -1:
                first[c] = i
            elif i - first[c] - 1 != distance[c]:
                return False
        return True
