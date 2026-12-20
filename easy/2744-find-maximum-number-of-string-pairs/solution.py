from typing import List


class Solution:
    def maximumNumberOfStringPairs(self, words: List[str]) -> int:
        seen = set()
        pairs = 0
        for w in words:
            if w[::-1] in seen:
                pairs += 1
            seen.add(w)
        return pairs
