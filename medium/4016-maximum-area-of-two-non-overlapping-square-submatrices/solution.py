from typing import List


class Solution:
    def maxArea(self, mat: List[List[int]]) -> int:
        m, n = len(mat), len(mat[0])
        big = max(m, n) + 1
        size = min(m, n)
        # For each side s: extreme rows / columns of the bottom-right corners of all-ones
        # squares whose largest side is exactly s.
        min_r = [big] * (size + 2)
        max_r = [-1] * (size + 2)
        min_c = [big] * (size + 2)
        max_c = [-1] * (size + 2)
        prev = [0] * (n + 1)
        for i in range(m):
            cur = [0] * (n + 1)
            row = mat[i]
            for j in range(n):
                if row[j] == 1:
                    s = 1 + min(prev[j], prev[j + 1], cur[j])
                    cur[j + 1] = s
                    if i < min_r[s]:
                        min_r[s] = i
                    if i > max_r[s]:
                        max_r[s] = i
                    if j < min_c[s]:
                        min_c[s] = j
                    if j > max_c[s]:
                        max_c[s] = j
            prev = cur
        # A corner that fits a square of side s also fits every smaller side, so take
        # suffix extremes. Two side-k squares can be disjoint exactly when two corners
        # are at least k apart in rows or in columns.
        best = 0
        lo_r, hi_r, lo_c, hi_c = big, -1, big, -1
        for k in range(size, 0, -1):
            lo_r = min(lo_r, min_r[k])
            hi_r = max(hi_r, max_r[k])
            lo_c = min(lo_c, min_c[k])
            hi_c = max(hi_c, max_c[k])
            if hi_r >= 0 and (hi_r - lo_r >= k or hi_c - lo_c >= k):
                best = k
                break
        return best * best
