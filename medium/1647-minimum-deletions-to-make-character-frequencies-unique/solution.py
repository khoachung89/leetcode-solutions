from collections import Counter


class Solution:
    def minDeletions(self, s: str) -> int:
        freqs = sorted(Counter(s).values(), reverse=True)
        deletions = 0
        allowed = len(s)  # the highest count the next letter may keep
        for f in freqs:
            keep = min(f, allowed)
            deletions += f - keep
            allowed = max(keep - 1, 0)
        return deletions
