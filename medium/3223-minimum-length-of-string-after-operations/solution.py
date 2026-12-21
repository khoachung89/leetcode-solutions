from collections import Counter


class Solution:
    def minimumLength(self, s: str) -> int:
        # a letter seen c times can be cut down to 1 (c odd) or 2 (c even)
        return sum(1 if c % 2 else 2 for c in Counter(s).values())
