from typing import List


class Solution:
    def colorTheArray(self, n: int, queries: List[List[int]]) -> List[int]:
        colors = [0] * n
        same = 0  # adjacent pairs with equal non-zero colors
        ans = []
        for i, c in queries:
            old = colors[i]
            for j in (i - 1, i + 1):
                if 0 <= j < n:
                    if old != 0 and colors[j] == old:
                        same -= 1  # the pair (i, j) stops matching
                    if colors[j] == c:
                        same += 1  # the pair (i, j) starts matching (c is never 0)
            colors[i] = c
            ans.append(same)
        return ans
