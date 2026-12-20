from typing import List


class Solution:
    def deleteAndEarn(self, nums: List[int]) -> int:
        m = max(nums)
        points = [0] * (m + 1)  # points[v] = total gained by taking every v
        for x in nums:
            points[x] += x
        take, skip = 0, 0  # best totals with value v taken / not taken
        for v in range(m + 1):
            take, skip = skip + points[v], max(take, skip)
        return max(take, skip)
