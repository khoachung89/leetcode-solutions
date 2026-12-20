from typing import List


class Solution:
    def minimumTotal(self, triangle: List[List[int]]) -> int:
        # best[j] = cheapest path from position j of the current row down to the bottom.
        best = list(triangle[-1])
        for i in range(len(triangle) - 2, -1, -1):
            row = triangle[i]
            for j in range(len(row)):
                # best[j + 1] is still the lower row's value; best[j] is overwritten last.
                best[j] = row[j] + min(best[j], best[j + 1])
        return best[0]
