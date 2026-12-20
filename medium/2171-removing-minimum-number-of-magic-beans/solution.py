from typing import List


class Solution:
    def minimumRemoval(self, beans: List[int]) -> int:
        beans = sorted(beans)
        n = len(beans)
        total = sum(beans)
        # If every bag keeps beans[i] (bags before i are emptied), we keep beans[i] * (n - i).
        keep = max(b * (n - i) for i, b in enumerate(beans))
        return total - keep
