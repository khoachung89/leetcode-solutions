from typing import List


class Solution:
    def findMatrix(self, nums: List[int]) -> List[List[int]]:
        count = {}   # value -> how many copies were placed so far
        rows = []
        for x in nums:
            k = count.get(x, 0)   # the k-th copy of x goes to row k
            if k == len(rows):
                rows.append([])
            rows[k].append(x)
            count[x] = k + 1
        return rows
