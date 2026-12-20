from typing import List


class Solution:
    def minDeletionSize(self, strs: List[str]) -> int:
        # Keep the longest chain of columns i < j where every row has
        # strs[r][i] <= strs[r][j]; delete the rest.
        m = len(strs[0])
        best = [1] * m  # best[j]: longest chain of kept columns ending at column j
        for j in range(m):
            for i in range(j):
                if best[i] + 1 > best[j] and all(row[i] <= row[j] for row in strs):
                    best[j] = best[i] + 1
        return m - max(best)
