from collections import Counter
from typing import List


class Solution:
    def countWords(self, words1: List[str], words2: List[str]) -> int:
        c1, c2 = Counter(words1), Counter(words2)
        return sum(1 for w, cnt in c1.items() if cnt == 1 and c2.get(w, 0) == 1)
