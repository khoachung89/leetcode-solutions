class Solution:
    def maxLengthBetweenEqualCharacters(self, s: str) -> int:
        first = {}  # character -> index of its first occurrence
        best = -1
        for i, c in enumerate(s):
            if c in first:
                best = max(best, i - first[c] - 1)
            else:
                first[c] = i
        return best
