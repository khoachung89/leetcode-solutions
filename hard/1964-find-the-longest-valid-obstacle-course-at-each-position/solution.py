from bisect import bisect_right
from typing import List


class Solution:
    def longestObstacleCourseAtEachPosition(self, obstacles: List[int]) -> List[int]:
        # tails[L - 1] = smallest last height of a non-decreasing course of length L
        tails: List[int] = []
        ans = []
        for h in obstacles:
            i = bisect_right(tails, h)  # first tail strictly greater than h
            if i == len(tails):
                tails.append(h)
            else:
                tails[i] = h
            ans.append(i + 1)
        return ans
