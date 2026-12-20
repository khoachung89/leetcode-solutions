from typing import List


class Solution:
    def minGroups(self, intervals: List[List[int]]) -> int:
        starts = sorted(a for a, _ in intervals)
        ends = sorted(b for _, b in intervals)
        groups = 0
        j = 0  # ends[j] is the earliest end not yet reused
        for s in starts:
            if ends[j] < s:
                j += 1  # that group is free again: reuse it
            else:
                groups += 1
        return groups
