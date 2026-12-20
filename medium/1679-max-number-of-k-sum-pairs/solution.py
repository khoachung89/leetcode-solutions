from typing import List


class Solution:
    def maxOperations(self, nums: List[int], k: int) -> int:
        waiting = {}  # value -> how many copies are still unpaired
        ops = 0
        for x in nums:
            need = k - x
            if waiting.get(need, 0) > 0:
                waiting[need] -= 1
                ops += 1
            else:
                waiting[x] = waiting.get(x, 0) + 1
        return ops
