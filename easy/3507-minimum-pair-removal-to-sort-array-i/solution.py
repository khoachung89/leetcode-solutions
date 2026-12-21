from typing import List


class Solution:
    def minimumPairRemoval(self, nums: List[int]) -> int:
        arr = list(nums)
        ops = 0
        while any(arr[i] > arr[i + 1] for i in range(len(arr) - 1)):
            # leftmost adjacent pair with the smallest sum
            best = 0
            for i in range(1, len(arr) - 1):
                if arr[i] + arr[i + 1] < arr[best] + arr[best + 1]:
                    best = i
            arr[best:best + 2] = [arr[best] + arr[best + 1]]
            ops += 1
        return ops
