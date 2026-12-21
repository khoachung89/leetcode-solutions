from collections import Counter


class Solution:
    def findValidPair(self, s: str) -> str:
        cnt = Counter(s)
        for a, b in zip(s, s[1:]):
            if a != b and cnt[a] == int(a) and cnt[b] == int(b):
                return a + b
        return ""
