class Solution:
    def minimumPushes(self, word: str) -> int:
        counts = [0] * 26
        for ch in word:
            counts[ord(ch) - 97] += 1
        counts.sort(reverse=True)
        # The i-th most frequent letter (0-based) lands at position i // 8 on some key.
        return sum(c * (i // 8 + 1) for i, c in enumerate(counts))
