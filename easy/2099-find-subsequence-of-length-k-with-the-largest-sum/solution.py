from typing import List


class Solution:
    def maxSubsequence(self, nums: List[int], k: int) -> List[int]:
        # indexes of the k largest values, then put them back in their original order
        top = sorted(range(len(nums)), key=lambda i: -nums[i])[:k]
        return [nums[i] for i in sorted(top)]
