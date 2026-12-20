from typing import List


class Solution:
    def getAverages(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        width = 2 * k + 1
        result = [-1] * n
        if width > n:
            return result
        window = sum(nums[:width])  # sum of nums[i - k .. i + k] for i = k
        for i in range(k, n - k):
            if i > k:
                window += nums[i + k] - nums[i - k - 1]
            result[i] = window // width
        return result
