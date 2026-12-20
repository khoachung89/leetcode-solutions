from typing import List


class Solution:
    def maxCount(self, banned: List[int], n: int, maxSum: int) -> int:
        blocked = set(banned)
        total = 0
        count = 0
        for x in range(1, n + 1):
            if x in blocked:
                continue
            if total + x > maxSum:
                break
            total += x
            count += 1
        return count
