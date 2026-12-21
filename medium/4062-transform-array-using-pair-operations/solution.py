from typing import List


class Solution:
    def canTransform(self, source: List[int], target: List[int]) -> bool:
        # Each operation keeps source[i] + source[j] unchanged, so the total is invariant;
        # with two or more cells any array with the same total can be reached.
        return sum(source) == sum(target)
