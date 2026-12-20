from typing import List


class Solution:
    def maxAlternatingSum(self, nums: List[int]) -> int:
        # even: best sum ending after an added pick (odd length, next pick is subtracted)
        # odd:  best sum ending after a subtracted pick or empty (next pick is added)
        even, odd = 0, 0
        for x in nums:
            even, odd = max(even, odd + x), max(odd, even - x)
        return even
