class Solution:
    def maxSubstrings(self, word: str) -> int:
        first = {}  # letter -> first index since the last chosen substring
        count = 0
        for i, ch in enumerate(word):
            if ch not in first:
                first[ch] = i
            elif i - first[ch] + 1 >= 4:
                # Earliest possible end of a valid piece: take it and start afresh.
                count += 1
                first.clear()
        return count
