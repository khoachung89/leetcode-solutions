from typing import List


class Solution:
    def findContentChildren(self, g: List[int], s: List[int]) -> int:
        g.sort()
        s.sort()
        child = 0
        # Hand out cookies from smallest to largest; each cookie goes to the least greedy child left
        # if it is big enough, otherwise it is too small for every remaining child and is skipped.
        for size in s:
            if child < len(g) and size >= g[child]:
                child += 1
        return child
