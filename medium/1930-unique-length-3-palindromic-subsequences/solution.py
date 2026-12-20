class Solution:
    def countPalindromicSubsequence(self, s: str) -> int:
        first = {}
        last = {}
        for i, ch in enumerate(s):
            first.setdefault(ch, i)
            last[ch] = i
        total = 0
        # A palindrome "c x c" exists iff some x occurs strictly between the first and last c.
        for ch, lo in first.items():
            hi = last[ch]
            if hi - lo >= 2:
                total += len(set(s[lo + 1 : hi]))
        return total
