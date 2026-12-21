from typing import List


class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        # groups: (AND value, how many subarrays ending at the current index have it).
        # Each extension can only clear bits, so there are at most ~31 distinct values.
        groups: List[List[int]] = []
        total = 0
        for x in nums:
            nxt: List[List[int]] = []
            for v, c in groups:
                w = v & x
                if nxt and nxt[-1][0] == w:
                    nxt[-1][1] += c
                else:
                    nxt.append([w, c])
            if nxt and nxt[-1][0] == x:
                nxt[-1][1] += 1  # the one-element subarray [x]
            else:
                nxt.append([x, 1])
            groups = nxt
            for v, c in groups:
                if v == k:
                    total += c
        return total
