from typing import List


class Solution:
    def countMatchingSubarrays(self, nums: List[int], pattern: List[int]) -> int:
        def sign(a: int, b: int) -> int:
            return (b > a) - (b < a)

        m = len(pattern)
        count = 0
        for start in range(len(nums) - m):
            if all(sign(nums[start + k], nums[start + k + 1]) == pattern[k] for k in range(m)):
                count += 1
        return count
