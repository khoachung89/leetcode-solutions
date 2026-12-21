from typing import List


class Solution:
    def longestSubsequence(self, nums: List[int]) -> int:
        V = max(nums)
        # best[v][d]: longest valid subsequence ending with value v whose last
        # difference is >= d (a single element counts for every d)
        best = [[0] * (V + 1) for _ in range(V + 1)]
        ans = 1
        for x in nums:
            ext = [0] * (V + 1)  # ext[d]: longest new subsequence ending at x with last difference exactly d
            for v in range(1, V + 1):
                row = best[v]
                if row[0]:  # value v was seen before
                    d = abs(x - v)
                    if row[d] + 1 > ext[d]:
                        ext[d] = row[d] + 1
            row = best[x]
            run = 1  # suffix maximum of ext, at least the single element x
            for d in range(V, -1, -1):
                if ext[d] > run:
                    run = ext[d]
                if run > row[d]:
                    row[d] = run
            if row[0] > ans:
                ans = row[0]
        return ans
