from collections import Counter
from typing import List


class Solution:
    def minSetSize(self, arr: List[int]) -> int:
        n = len(arr)
        removed = 0
        chosen = 0
        # Greedy: always remove the most frequent remaining value.
        for freq in sorted(Counter(arr).values(), reverse=True):
            removed += freq
            chosen += 1
            if 2 * removed >= n:
                break
        return chosen
