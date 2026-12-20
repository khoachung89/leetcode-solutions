class Solution:
    def appealSum(self, s: str) -> int:
        n = len(s)
        last = [-1] * 26  # latest index of each letter so far
        total = 0
        for i, ch in enumerate(s):
            c = ord(ch) - 97
            # s[i] is the first copy of its letter in substrings starting in (last[c], i]
            # and ending anywhere in [i, n).
            total += (i - last[c]) * (n - i)
            last[c] = i
        return total
