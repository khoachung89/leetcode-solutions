from typing import List


class Solution:
    def minZeroArray(self, nums: List[int], queries: List[List[int]]) -> int:
        n = len(nums)
        diff = [0] * (n + 1)
        power = 0  # total decrement available at index i from the queries taken so far
        k = 0      # number of queries taken
        for i in range(n):
            power += diff[i]
            while power < nums[i]:
                if k == len(queries):
                    return -1
                l, r, val = queries[k]
                k += 1
                if r < i:
                    continue  # this query only touches indexes already handled
                if l <= i:
                    power += val
                else:
                    diff[l] += val
                diff[r + 1] -= val
        return k
