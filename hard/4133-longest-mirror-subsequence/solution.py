from typing import List


class Solution:
    def longestMirrorSubsequence(self, nums: List[int]) -> int:
        n = len(nums)
        half = n // 2
        off = 20 * half  # sums of up to `half` values lie in [-off, off]
        size = 2 * off + 1

        def table(values):
            # t[i][m][s + off]: can we pick m of the first i values with sum s?
            t = [[[False] * size for _ in range(half + 1)] for _ in range(len(values) + 1)]
            t[0][0][off] = True
            for i, v in enumerate(values):
                cur, nxt = t[i], t[i + 1]
                for m in range(half + 1):
                    nxt[m][:] = cur[m]
                for m in range(1, half + 1):
                    src, dst = cur[m - 1], nxt[m]
                    for s in range(size):
                        if src[s] and 0 <= s + v < size:
                            dst[s + v] = True
            return t

        pre = table(nums)
        rev = table(nums[::-1])  # rev[j]: picks from the last j values

        def match(a, b):
            for m in range(half, 0, -1):
                if any(x and y for x, y in zip(a[m], b[m])):
                    return m
            return 0

        best = 1
        for b in range(1, n):  # even: first half from [0, b), second half from [b, n)
            best = max(best, 2 * match(pre[b], rev[n - b]))
        for c in range(n):  # odd: middle element at c
            best = max(best, 2 * match(pre[c], rev[n - 1 - c]) + 1)
        return best
