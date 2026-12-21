from typing import List


class Solution:
    def maxKDistinct(self, nums: List[int], k: int) -> List[int]:
        # all values are positive, so taking more distinct values never hurts
        return sorted(set(nums), reverse=True)[:k]
