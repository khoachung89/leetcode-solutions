from typing import List


class Solution:
    def numberOfPoints(self, nums: List[List[int]]) -> int:
        top = max(end for _, end in nums)
        diff = [0] * (top + 2)  # difference array over the points
        for start, end in nums:
            diff[start] += 1
            diff[end + 1] -= 1
        covered = 0
        running = 0
        for p in range(top + 1):
            running += diff[p]
            if running > 0:
                covered += 1
        return covered
