from collections import Counter
from typing import List


class Solution:
    def countWordOccurrences(self, chunks: List[str], queries: List[str]) -> List[int]:
        s = "".join(chunks)
        n = len(s)
        counts = Counter()
        start = -1  # start of the current word, -1 when outside a word
        for i, ch in enumerate(s):
            joiner = ch == "-" and 0 < i < n - 1 and s[i - 1].isalpha() and s[i + 1].isalpha()
            if ch.isalpha() or joiner:
                if start < 0:
                    start = i
            elif start >= 0:
                counts[s[start:i]] += 1
                start = -1
        if start >= 0:
            counts[s[start:]] += 1
        return [counts[q] for q in queries]
