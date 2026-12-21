from typing import List


class Solution:
    def sumDigitDifferences(self, nums: List[int]) -> int:
        n = len(nums)
        total = 0
        values = list(nums)
        while values[0] > 0:  # every number has the same digit count
            count = [0] * 10
            for i, v in enumerate(values):
                count[v % 10] += 1
                values[i] = v // 10
            # each pair with different digits here is counted twice in the sum below
            total += sum(c * (n - c) for c in count) // 2
        return total
