from typing import List


class Solution:
    def kthLargestNumber(self, nums: List[str], k: int) -> str:
        # No leading zeros: a longer string is a larger number; equal lengths compare as text.
        return sorted(nums, key=lambda s: (len(s), s), reverse=True)[k - 1]
