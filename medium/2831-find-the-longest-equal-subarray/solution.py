from collections import defaultdict
from typing import List


class Solution:
    def longestEqualSubarray(self, nums: List[int], k: int) -> int:
        positions = defaultdict(list)
        for i, v in enumerate(nums):
            positions[v].append(i)
        best = 0
        for pos in positions.values():
            left = 0
            for right in range(len(pos)):
                # Elements to delete between pos[left] and pos[right]:
                # the span length minus the kept copies of this value.
                while pos[right] - pos[left] - (right - left) > k:
                    left += 1
                best = max(best, right - left + 1)
        return best
