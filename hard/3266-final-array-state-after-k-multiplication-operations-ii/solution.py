import heapq
from typing import List

MOD = 10**9 + 7


class Solution:
    def getFinalState(self, nums: List[int], k: int, multiplier: int) -> List[int]:
        if multiplier == 1:
            return nums
        n = len(nums)
        mx = max(nums)
        heap = [(x, i) for i, x in enumerate(nums)]
        heapq.heapify(heap)
        # phase 1: simulate until even the smallest value would pass the maximum when multiplied
        while k and heap[0][0] * multiplier <= mx:
            x, i = heapq.heappop(heap)
            heapq.heappush(heap, (x * multiplier, i))
            k -= 1
        # phase 2: the operations now go round-robin in (value, index) order
        order = sorted(heap)
        full, extra = divmod(k, n)
        base = pow(multiplier, full, MOD)
        res = [0] * n
        for pos, (x, i) in enumerate(order):
            f = base * multiplier % MOD if pos < extra else base
            res[i] = x % MOD * f % MOD
        return res
