from typing import List


class Solution:
    def makeSimilar(self, nums: List[int], target: List[int]) -> int:
        # Each operation moves 2 units between two elements of the same
        # parity, so match odds with odds and evens with evens, both sorted.
        def split(arr):
            return (sorted(x for x in arr if x % 2), sorted(x for x in arr if x % 2 == 0))

        n_odd, n_even = split(nums)
        t_odd, t_even = split(target)
        diff = sum(abs(a - b) for a, b in zip(n_odd, t_odd))
        diff += sum(abs(a - b) for a, b in zip(n_even, t_even))
        # Every operation closes 4 units of total absolute difference.
        return diff // 4
