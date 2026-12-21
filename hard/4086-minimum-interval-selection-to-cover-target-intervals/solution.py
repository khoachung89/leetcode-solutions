from typing import List


class Solution:
    def minSelection(self, availableIntervals: List[List[int]], targetIntervals: List[List[int]]) -> int:
        # 1. merge the targets into disjoint blocks (closed intervals that share
        #    a point join; [1,3] and [4,5] stay apart: 3.5 need not be covered)
        blocks = []
        for a, b in sorted(targetIntervals):
            if blocks and a <= blocks[-1][1]:
                blocks[-1][1] = max(blocks[-1][1], b)
            else:
                blocks.append([a, b])
        avail = sorted(availableIntervals)
        k = 0
        best = -1  # largest right end among intervals whose start is <= the need point
        reach = -1  # everything required up to reach is covered
        count = 0
        for a, b in blocks:
            while reach < b:
                if reach < a:
                    x, strict = a, False  # need the point a itself
                else:
                    x, strict = reach, True  # need the points just after reach
                while k < len(avail) and avail[k][0] <= x:
                    best = max(best, avail[k][1])
                    k += 1
                if best < x or (strict and best == x):
                    return -1
                reach = best
                count += 1
        return count
