from collections import Counter
from typing import List


class Solution:
    def prefixConnected(self, words: List[str], k: int) -> int:
        count = Counter(w[:k] for w in words if len(w) >= k)
        return sum(1 for c in count.values() if c >= 2)
