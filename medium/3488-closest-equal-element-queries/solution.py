from typing import List


class Solution:
    def solveQueries(self, nums: List[int], queries: List[int]) -> List[int]:
        n = len(nums)
        positions = {}
        for i, v in enumerate(nums):
            positions.setdefault(v, []).append(i)

        best = [-1] * n
        for idx in positions.values():
            m = len(idx)
            if m == 1:
                continue
            for p in range(m):
                i = idx[p]
                # the nearest equal values are the previous and next index in the group (wrapping around)
                for j in (idx[p - 1], idx[(p + 1) % m]):
                    d = abs(i - j)
                    d = min(d, n - d)
                    if best[i] == -1 or d < best[i]:
                        best[i] = d
        return [best[q] for q in queries]
