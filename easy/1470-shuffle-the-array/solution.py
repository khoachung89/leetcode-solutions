from typing import List


class Solution:
    def shuffle(self, nums: List[int], n: int) -> List[int]:
        # Interleave the first half (x's) with the second half (y's).
        result = []
        for i in range(n):
            result.append(nums[i])
            result.append(nums[i + n])
        return result
