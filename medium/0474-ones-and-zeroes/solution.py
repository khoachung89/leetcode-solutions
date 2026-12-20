from typing import List


class Solution:
    def findMaxForm(self, strs: List[str], m: int, n: int) -> int:
        # best[z][o]: largest subset using at most z zeros and o ones.
        best = [[0] * (n + 1) for _ in range(m + 1)]
        for s in strs:
            zeros = s.count("0")
            ones = len(s) - zeros
            # Go downward so each string is used at most once (0/1 knapsack).
            for z in range(m, zeros - 1, -1):
                row, prev = best[z], best[z - zeros]
                for o in range(n, ones - 1, -1):
                    if prev[o - ones] + 1 > row[o]:
                        row[o] = prev[o - ones] + 1
        return best[m][n]
