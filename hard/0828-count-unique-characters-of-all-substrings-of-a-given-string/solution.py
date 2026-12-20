class Solution:
    def uniqueLetterString(self, s: str) -> int:
        n = len(s)
        # For each letter: the two most recent positions where it appeared (-1 = none).
        prev2 = [-1] * 26
        prev1 = [-1] * 26
        total = 0
        for i, ch in enumerate(s):
            c = ord(ch) - 65
            if prev1[c] != -1:
                # The occurrence at prev1[c] is unique in substrings that start after
                # prev2[c] and end before i.
                total += (prev1[c] - prev2[c]) * (i - prev1[c])
            prev2[c], prev1[c] = prev1[c], i
        for c in range(26):
            if prev1[c] != -1:
                total += (prev1[c] - prev2[c]) * (n - prev1[c])
        return total
