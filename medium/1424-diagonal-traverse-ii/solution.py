from typing import List


class Solution:
    def findDiagonalOrder(self, nums: List[List[int]]) -> List[int]:
        buckets: List[List[int]] = []  # buckets[d] = values with row + col == d
        # Rows from the bottom up, so each diagonal is filled bottom-left first.
        for i in range(len(nums) - 1, -1, -1):
            for j, val in enumerate(nums[i]):
                d = i + j
                while len(buckets) <= d:
                    buckets.append([])
                buckets[d].append(val)
        return [val for bucket in buckets for val in bucket]
