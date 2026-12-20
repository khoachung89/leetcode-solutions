from collections import Counter
from typing import List


class Solution:
    def mostCommonWord(self, paragraph: str, banned: List[str]) -> str:
        banned_set = set(banned)
        # Every non-letter separates words; compare in lower case.
        cleaned = "".join(ch.lower() if ch.isalpha() else " " for ch in paragraph)
        counts = Counter(w for w in cleaned.split() if w not in banned_set)
        return max(counts, key=counts.get)
