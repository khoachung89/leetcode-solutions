from typing import List


class Solution:
    def intersection(self, nums: List[List[int]]) -> List[int]:
        count = [0] * 1001  # values are in 1..1000
        for arr in nums:
            for x in arr:  # values inside one array are distinct
                count[x] += 1
        return [v for v in range(1001) if count[v] == len(nums)]
