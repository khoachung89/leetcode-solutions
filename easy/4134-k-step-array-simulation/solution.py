from typing import List


class Solution:
    def simulateArray(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        cur = list(nums)
        for _ in range(k):
            nxt = cur[:]
            for i in range(n):
                if i > 0 and cur[i] > cur[i - 1]:
                    nxt[i] += 1
                if i < n - 1 and cur[i] <= cur[i + 1]:
                    nxt[i] -= 1
            cur = nxt
        return cur
