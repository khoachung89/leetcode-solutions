from bisect import bisect_left
from typing import List


class Solution:
    def maximumSumQueries(self, nums1: List[int], nums2: List[int], queries: List[List[int]]) -> List[int]:
        pairs = sorted(zip(nums1, nums2), key=lambda p: -p[0])
        order = sorted(range(len(queries)), key=lambda q: -queries[q][0])
        ys: List[int] = []    # increasing from bottom to top
        sums: List[int] = []  # decreasing from bottom to top
        ans = [-1] * len(queries)
        j = 0
        for qi in order:
            x, y = queries[qi]
            # Add every pair whose first value qualifies; keep only non-dominated ones.
            while j < len(pairs) and pairs[j][0] >= x:
                a, b = pairs[j]
                j += 1
                while sums and sums[-1] <= a + b:
                    ys.pop()
                    sums.pop()
                if not ys or ys[-1] < b:
                    ys.append(b)
                    sums.append(a + b)
            k = bisect_left(ys, y)
            if k < len(ys):
                ans[qi] = sums[k]
        return ans
