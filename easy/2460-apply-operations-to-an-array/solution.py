from typing import List


class Solution:
    def applyOperations(self, nums: List[int]) -> List[int]:
        a = nums[:]
        n = len(a)
        for i in range(n - 1):
            if a[i] == a[i + 1]:
                a[i] *= 2
                a[i + 1] = 0
        res = [0] * n
        w = 0  # next slot for a non-zero value
        for x in a:
            if x != 0:
                res[w] = x
                w += 1
        return res
