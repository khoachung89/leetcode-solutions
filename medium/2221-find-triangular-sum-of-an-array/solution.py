from typing import List


class Solution:
    def triangularSum(self, nums: List[int]) -> int:
        row = list(nums)
        # Each round the row shrinks by one; overwrite it in place.
        for length in range(len(row) - 1, 0, -1):
            for i in range(length):
                row[i] = (row[i] + row[i + 1]) % 10
        return row[0]
