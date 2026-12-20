from collections import Counter
from typing import List


class Solution:
    def findOriginalArray(self, changed: List[int]) -> List[int]:
        if len(changed) % 2:
            return []
        count = Counter(changed)
        original = []
        # smallest first: the smallest value left can only be an original, never a double
        for x in sorted(count):
            if count[x] == 0:
                continue
            if x == 0:
                if count[0] % 2:
                    return []
                original.extend([0] * (count[0] // 2))
                continue
            if count[2 * x] < count[x]:
                return []
            count[2 * x] -= count[x]
            original.extend([x] * count[x])
        return original
