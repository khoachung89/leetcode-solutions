from typing import List


class Solution:
    def minAdjacentSwaps(self, nums: List[int], a: int, b: int) -> int:
        MOD = 10**9 + 7
        # Label each value 0 (< a), 1 (in [a, b]) or 2 (> b). The fewest adjacent swaps that sort
        # the labels is the number of inversions: pairs i < j with label[i] > label[j].
        seen = [0, 0, 0]
        swaps = 0
        for v in nums:
            label = 0 if v < a else (1 if v <= b else 2)
            swaps += sum(seen[label + 1:])
            seen[label] += 1
        return swaps % MOD
