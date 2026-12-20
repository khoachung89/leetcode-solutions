from typing import List


class Solution:
    def minDeletionSize(self, strs: List[str]) -> int:
        n = len(strs)
        # settled[i] is True once the kept columns already make strs[i] < strs[i + 1].
        settled = [False] * (n - 1)
        deleted = 0
        for col in range(len(strs[0])):
            # A column must go if it puts some unsettled pair out of order.
            if any(not settled[i] and strs[i][col] > strs[i + 1][col] for i in range(n - 1)):
                deleted += 1
                continue
            # Keep it: pairs that differ here are now decided for good.
            for i in range(n - 1):
                if strs[i][col] < strs[i + 1][col]:
                    settled[i] = True
        return deleted
