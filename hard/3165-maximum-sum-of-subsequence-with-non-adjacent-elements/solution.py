from typing import List

MOD = 10**9 + 7


class Solution:
    def maximumSumSubsequence(self, nums: List[int], queries: List[List[int]]) -> int:
        # Each segment-tree node keeps four best sums, by whether its first / last element may be taken:
        # f11 no restriction, f10 last excluded, f01 first excluded, f00 both excluded.
        size = 1
        while size < len(nums):
            size *= 2
        f00 = [0] * (2 * size)
        f01 = [0] * (2 * size)
        f10 = [0] * (2 * size)
        f11 = [0] * (2 * size)

        def pull(i: int) -> None:
            l, r = 2 * i, 2 * i + 1
            f00[i] = max(f00[l] + f10[r], f01[l] + f00[r])
            f01[i] = max(f00[l] + f11[r], f01[l] + f01[r])
            f10[i] = max(f10[l] + f10[r], f11[l] + f00[r])
            f11[i] = max(f10[l] + f11[r], f11[l] + f01[r])

        for i, v in enumerate(nums):
            f11[size + i] = max(v, 0)  # a leaf: take it or not; the other states must skip it
        for i in range(size - 1, 0, -1):
            pull(i)

        total = 0
        for pos, value in queries:
            i = size + pos
            f11[i] = max(value, 0)
            i >>= 1
            while i:
                pull(i)
                i >>= 1
            total += f11[1]
        return total % MOD
