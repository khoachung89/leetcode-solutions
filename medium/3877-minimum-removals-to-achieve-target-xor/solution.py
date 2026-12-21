from typing import List


class Solution:
    def minRemovals(self, nums: List[int], target: int) -> int:
        SIZE = 1 << 14  # values and target are below 2^14, so every XOR is too
        # keep[x]: the most elements we can keep (so far) with XOR x; -1 if unreachable
        keep = [-1] * SIZE
        keep[0] = 0
        for v in nums:
            nxt = keep[:]  # option 1: remove v
            for x in range(SIZE):
                if keep[x] >= 0 and keep[x] + 1 > nxt[x ^ v]:
                    nxt[x ^ v] = keep[x] + 1  # option 2: keep v
            keep = nxt
        return -1 if keep[target] < 0 else len(nums) - keep[target]
