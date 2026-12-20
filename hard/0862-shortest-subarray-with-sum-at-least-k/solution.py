from collections import deque
from typing import List


class Solution:
    def shortestSubarray(self, nums: List[int], k: int) -> int:
        n = len(nums)
        prefix = [0] * (n + 1)
        for i, x in enumerate(nums):
            prefix[i + 1] = prefix[i] + x
        best = n + 1
        dq = deque()  # start indices with strictly increasing prefix values
        for j in range(n + 1):
            # Any start whose window already reaches k is done: later ends only give longer windows.
            while dq and prefix[j] - prefix[dq[0]] >= k:
                best = min(best, j - dq.popleft())
            # A start with a prefix >= prefix[j] is worse than j itself (larger and earlier).
            while dq and prefix[dq[-1]] >= prefix[j]:
                dq.pop()
            dq.append(j)
        return best if best <= n else -1
