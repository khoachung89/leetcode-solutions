from typing import List


class Solution:
    def isIdealPermutation(self, nums: List[int]) -> bool:
        # Every local inversion is global, so the counts match exactly when there is no
        # non-adjacent inversion. For a permutation of 0..n-1 that means no value
        # may sit more than one place away from its own index.
        return all(abs(v - i) <= 1 for i, v in enumerate(nums))
