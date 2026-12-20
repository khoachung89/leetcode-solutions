class Solution:
    def areOccurrencesEqual(self, s: str) -> bool:
        counts = [0] * 26
        for ch in s:
            counts[ord(ch) - 97] += 1
        return len({c for c in counts if c > 0}) == 1
