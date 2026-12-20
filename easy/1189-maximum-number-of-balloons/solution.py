from collections import Counter


class Solution:
    def maxNumberOfBalloons(self, text: str) -> int:
        have = Counter(text)
        need = Counter("balloon")  # b:1 a:1 l:2 o:2 n:1
        return min(have[ch] // k for ch, k in need.items())
