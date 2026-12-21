from typing import List


class Solution:
    def minimumSeconds(self, nums: List[int]) -> int:
        n = len(nums)
        first = {}
        last = {}
        widest = {}  # value -> largest run of other cells between two of its copies
        for i, v in enumerate(nums):
            if v in last:
                widest[v] = max(widest[v], i - last[v] - 1)
            else:
                first[v] = i
                widest[v] = 0
            last[v] = i
        best = n
        for v, g in widest.items():
            # Close the circle: the gap from the last copy around to the first.
            g = max(g, n - last[v] + first[v] - 1)
            # A gap of g cells fills from both ends, one cell per side per second.
            best = min(best, (g + 1) // 2)
        return best
