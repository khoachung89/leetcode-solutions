from typing import List


class Solution:
    def minimumIndex(self, nums: List[int]) -> int:
        # Boyer-Moore vote finds the dominant value
        candidate, votes = 0, 0
        for x in nums:
            if votes == 0:
                candidate = x
            votes += 1 if x == candidate else -1
        total = nums.count(candidate)
        n = len(nums)
        left = 0
        for i in range(n - 1):
            if nums[i] == candidate:
                left += 1
            right = total - left
            if left * 2 > i + 1 and right * 2 > n - i - 1:
                return i
        return -1
