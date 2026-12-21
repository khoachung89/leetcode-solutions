from typing import List


class Solution:
    def minSwaps(self, nums: List[int]) -> int:
        n = len(nums)
        evens = [i for i, x in enumerate(nums) if x % 2 == 0]
        best = -1

        # evens go to indexes start, start + 2, ...; each keeps its relative order
        for start in (0, 1):
            need = (n - start + 1) // 2  # how many even slots this pattern has
            if len(evens) != need:
                continue
            cost = sum(abs(p - (start + 2 * i)) for i, p in enumerate(evens))
            if best == -1 or cost < best:
                best = cost
        return best
